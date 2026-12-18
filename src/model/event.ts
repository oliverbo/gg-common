import type { Artist } from "./artist";
import type { UniqueObject, WebEntity } from "./base";

/** A live show, such as a concert, with a lineup of artists and a photo gallery. */
export interface Event extends WebEntity {
    name: string;
    eventDate: Date;
    venue?: string;
    city?: string;

    /** Free-text festival name including the year, e.g. "SXSW 2015". */
    festival?: string;

    /** Lineup as artist reference paths, e.g. "artists/<id>". */
    artistRefs: string[];
    photographer?: string;
    description?: string;
    coverPhotoId?: string;
    photoCount: number;
}

/** A photo taken at an event, stored in Cloud Storage in several sizes. */
export interface EventPhoto extends UniqueObject {
    /** Event reference path, e.g. "events/<id>". */
    eventRef: string;

    /** Artist shown in the photo, as a reference path, e.g. "artists/<id>". */
    artistRef?: string;
    displayUrl: string;
    thumbUrl: string;
    originalUrl?: string;
    width: number;
    height: number;
    caption?: string;

    /** Photo credit. Defaults to the event's photographer when not set. */
    credit?: string;
    sortOrder: number;
    createdAt: Date;
}

/** An event enriched with its lineup and photos. */
export interface EventDetails extends Event {
    artists: Artist[];
    photos: EventPhoto[];
}
