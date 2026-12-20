import {
    extractArtist,
    Source,
    type Album,
    type ArtistDetails,
    type EventDetails,
    type Post,
} from "./index";

describe("public API", () => {
    it("exports post tools directly", () => {
        expect(extractArtist("Artist - Song")).toBe("Artist");
    });

    it("exposes active and historical content sources", () => {
        expect(Source).toEqual({
            database: "DATABASE",
            ghost: "GHOST",
            legacyWordpress: "WORDPRESS",
        });
    });

    it("exports base and detail model types", () => {
        const album: Album = {
            artist: "Artist",
            favorite: false,
            isComplete: true,
            name: "Album",
            releaseDate: new Date("2026-08-06T00:00:00Z"),
            title: "Artist - Album",
        };
        const artist: ArtistDetails = {
            albums: [album],
            isComplete: true,
            name: "Artist",
            posts: [],
            songs: [],
        };

        expect(artist.albums[0].isComplete).toBe(true);
    });

    it("supports both multiple and legacy post artist references", () => {
        const post: Post = {
            artistRefs: ["artist-one", "artist-two"],
            title: "A collaborative post",
        };
        const legacyPost: Post = {
            artistRef: "artist-one",
            title: "A legacy post",
        };

        expect(post.artistRefs).toEqual(["artist-one", "artist-two"]);
        expect(legacyPost.artistRef).toBe("artist-one");
    });

    it("exports event and event photo types", () => {
        const event: EventDetails = {
            artistRefs: ["artists/artist-one"],
            artists: [{ name: "Artist", isComplete: true }],
            eventDate: new Date("2026-11-05T00:00:00Z"),
            festival: "Iceland Airwaves 2026",
            name: "Artist at Harpa",
            photoCount: 1,
            photos: [
                {
                    artistRef: "artists/artist-one",
                    createdAt: new Date("2026-11-06T00:00:00Z"),
                    displayUrl: "https://example.com/display.webp",
                    eventRef: "events/event-one",
                    height: 1600,
                    sortOrder: 0,
                    thumbUrl: "https://example.com/thumb.webp",
                    width: 2400,
                },
            ],
        };

        expect(event.photos[0].eventRef).toBe("events/event-one");
        expect(event.festival).toBe("Iceland Airwaves 2026");
    });
});
