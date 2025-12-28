declare namespace naver {
    namespace maps {
        class Map {
            constructor(element: HTMLElement, options: MapOptions);
            setCenter(latLng: LatLng): void;
            getCenter(): LatLng;
            setZoom(level: number): void;
            getZoom(): number;
        }

        class LatLng {
            constructor(lat: number, lng: number);
            lat(): number;
            lng(): number;
        }

        class Marker {
            constructor(options: MarkerOptions);
            setMap(map: Map | null): void;
            getPosition(): LatLng;
            setPosition(latLng: LatLng): void;
        }

        class InfoWindow {
            constructor(options: InfoWindowOptions);
            open(map: Map, marker: Marker): void;
            close(): void;
            setContent(content: string | HTMLElement): void;
        }

        interface MapOptions {
            center: LatLng;
            zoom: number;
            mapTypeId?: string;
            zoomControl?: boolean;
            zoomControlOptions?: {
                position: number;
            };
        }

        interface MarkerOptions {
            position: LatLng;
            map?: Map;
            icon?: {
                content?: string;
                size?: Size;
                anchor?: Point;
            };
            title?: string;
        }

        interface InfoWindowOptions {
            content: string | HTMLElement;
            borderWidth?: number;
            backgroundColor?: string;
            borderColor?: string;
            anchorSize?: Size;
            anchorColor?: string;
        }

        class Size {
            constructor(width: number, height: number);
        }

        class Point {
            constructor(x: number, y: number);
        }

        const Event: {
            addListener(target: object, type: string, listener: Function): void;
            removeListener(listener: object): void;
        };

        const Position: {
            TOP_RIGHT: number;
            TOP_LEFT: number;
            BOTTOM_RIGHT: number;
            BOTTOM_LEFT: number;
        };
    }
}

interface Window {
    naver: typeof naver;
}
