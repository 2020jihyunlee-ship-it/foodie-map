declare namespace kakao {
    namespace maps {
        function load(callback: () => void): void;

        class Map {
            constructor(container: HTMLElement, options: MapOptions);
            setCenter(latlng: LatLng): void;
            getCenter(): LatLng;
            setLevel(level: number): void;
            getLevel(): number;
            addControl(control: ZoomControl, position: ControlPosition): void;
        }

        class LatLng {
            constructor(latitude: number, longitude: number);
            getLat(): number;
            getLng(): number;
        }

        class Marker {
            constructor(options: MarkerOptions);
            setMap(map: Map | null): void;
            getPosition(): LatLng;
            setPosition(latlng: LatLng): void;
        }

        class CustomOverlay {
            constructor(options: CustomOverlayOptions);
            setMap(map: Map | null): void;
            getPosition(): LatLng;
            setPosition(latlng: LatLng): void;
            setContent(content: string | HTMLElement): void;
            getContent(): string | HTMLElement;
        }

        interface CustomOverlayOptions {
            position: LatLng;
            content: string | HTMLElement;
            map?: Map;
            clickable?: boolean;
            xAnchor?: number;
            yAnchor?: number;
            zIndex?: number;
        }

        class InfoWindow {
            constructor(options: InfoWindowOptions);
            open(map: Map, marker: Marker): void;
            close(): void;
            setContent(content: string | HTMLElement): void;
        }

        interface MapOptions {
            center: LatLng;
            level?: number;
        }

        interface MarkerOptions {
            position: LatLng;
            map?: Map;
            image?: MarkerImage;
            title?: string;
        }

        interface InfoWindowOptions {
            content: string | HTMLElement;
            removable?: boolean;
        }

        class MarkerImage {
            constructor(src: string, size: Size, options?: MarkerImageOptions);
        }

        interface MarkerImageOptions {
            offset?: Point;
            alt?: string;
            coords?: string;
            shape?: string;
        }

        class Size {
            constructor(width: number, height: number);
        }

        class Point {
            constructor(x: number, y: number);
        }

        namespace event {
            function addListener(target: object, type: string, handler: Function): void;
            function removeListener(target: object, type: string, handler: Function): void;
        }

        namespace services {
            class Places {
                constructor();
                keywordSearch(keyword: string, callback: PlacesSearchCallback): void;
            }

            interface PlacesSearchCallback {
                (data: PlaceResult[], status: Status): void;
            }

            interface PlaceResult {
                id: string;
                place_name: string;
                category_name: string;
                category_group_code: string;
                category_group_name: string;
                phone: string;
                address_name: string;
                road_address_name: string;
                x: string;
                y: string;
                place_url: string;
            }

            enum Status {
                OK = 'OK',
                ZERO_RESULT = 'ZERO_RESULT',
                ERROR = 'ERROR',
            }
        }

        enum ControlPosition {
            TOP = 1,
            TOPLEFT = 2,
            TOPRIGHT = 3,
            LEFT = 4,
            RIGHT = 5,
            BOTTOMLEFT = 6,
            BOTTOM = 7,
            BOTTOMRIGHT = 8,
        }

        class ZoomControl {
            constructor(options?: ZoomControlOptions);
        }

        interface ZoomControlOptions {
            position?: ControlPosition;
        }
    }
}

interface Window {
    kakao: typeof kakao;
}
