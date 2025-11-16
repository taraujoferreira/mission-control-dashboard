export interface Rocket {
    name: string;
    flickr_images: string[];
}

export interface Launchpad {
    region: string;
}

export interface Links {
    article?: string;
    webcast?: string;
    wikipedia?: string;
}

export interface Launch {
    id: string;
    name: string;
    date_utc: string;
    success: boolean | null;
    upcoming: boolean;
    rocket: Rocket;
    details?: string;
    launchpad: Launchpad;
    links: Links;
    flight_number: number;
}
