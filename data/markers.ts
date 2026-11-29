// Each marker is one place on the map.
// latitude: north/south position, longitude: east/west position (negative = west of Greenwich).
export type MapMarker = {
  id: string;
  title: string;        // shown in the white popup (callout) when the marker is tapped
  description: string;  // smaller text under the title
  latitude: number;
  longitude: number;
};

// Four places on the University of Oklahoma campus in Norman, Oklahoma.
export const markers: MapMarker[] = [
  {
    id: '1',
    title: 'Gaylord Family Oklahoma Memorial Stadium',
    description: 'Home of Sooners football',
    latitude: 35.2059,
    longitude: -97.4423,
  },
  {
    id: '2',
    title: 'Bizzell Memorial Library',
    description: 'Main library of the University of Oklahoma',
    latitude: 35.2079,
    longitude: -97.4457,
  },
  {
    id: '3',
    title: 'Fred Jones Jr. Museum of Art',
    description: 'OU art museum',
    latitude: 35.2112,
    longitude: -97.4471,
  },
  {
    id: '4',
    title: 'Sam Noble Museum',
    description: 'Oklahoma Museum of Natural History',
    latitude: 35.1946,
    longitude: -97.4490,
  },
];