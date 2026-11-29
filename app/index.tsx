import { useEffect, useRef, useState } from 'react';  
import * as Location from 'expo-location';           
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Stack } from 'expo-router';
import MapView, { MapMarker, Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { markers } from '../data/markers';


// Where the map starts when the app opens: the University of Oklahoma campus (Norman, OK).
// latitude/longitude = the center point of the map.
// latitudeDelta/longitudeDelta = how much area is visible (smaller = more zoomed in).
const INITIAL_REGION: Region = {
    latitude: 35.2059,
    longitude: -97.4457,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
};

export default function Home() {

    const mapRef = useRef<MapView>(null);

    const markerRefs = useRef<Record<string, MapMarker | null>>({});

    // true once the user allows location access
    const [hasLocationPermission, setHasLocationPermission] = useState(false);

    // Runs once when the screen opens: ask the user for location permission
    useEffect(() => {
        const askPermission = async () => {
            const { status } = await Location.requestForegroundPermissionsAsync();
            setHasLocationPermission(status === 'granted');
        };
        askPermission();
    }, []);

    const focusMap = () => {
        // The fixed place: Gaylord Family Oklahoma Memorial Stadium on the OU campus
        const OUStadium = {
            latitude: 35.2059,
            longitude: -97.4423,
            latitudeDelta: 0.005, // small delta = zoomed in close
            longitudeDelta: 0.005,
        };

        // Smoothly move the map there over 1 second (1000 ms)
        mapRef.current?.animateToRegion(OUStadium, 1000);

        // Open the stadium marker's popup (its id is '1' in data/markers.ts)
        markerRefs.current['1']?.showCallout();
    };

    return (
        <View style={styles.container}>
            {/* Adds the Focus button to the LEFT side of the header */}
            <Stack.Screen
                options={{
                    headerLeft: () => (
                        <TouchableOpacity onPress={focusMap}>
                            <Text style={styles.focusText}>Focus</Text>
                        </TouchableOpacity>
                    ),
                }}
            />
            <MapView
                ref={mapRef}
                style={StyleSheet.absoluteFill}   // map fills the whole screen under the header
                provider={PROVIDER_GOOGLE}        // use Google Maps (matches the design)
                initialRegion={INITIAL_REGION}    // start over the OU campus
                showsUserLocation={hasLocationPermission}      //blue dot at your position
                showsMyLocationButton={hasLocationPermission}  //round button, bottom right
            >
                {markers.map((marker) => (
                    <Marker
                        key={marker.id}                 // React needs a unique key for each item in a list
                        ref={(ref) => {                // save each marker's ref by its id
                            markerRefs.current[marker.id] = ref;
                        }}                      
                        coordinate={{
                            latitude: marker.latitude,
                            longitude: marker.longitude,
                        }}
                        title={marker.title}                   // shown in the popup when tapped
                        description={marker.description}
                    />
                ))}
            </MapView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, // take up all available space
    },
    focusText: {
        fontSize: 16,
        paddingHorizontal: 8,
    },
});
