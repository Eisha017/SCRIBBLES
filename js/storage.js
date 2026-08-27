/* =========================================================
   SCRIBBLES
   Local Storage Manager
   Storage Schema Version: 1.4.0
========================================================= */


/* =========================================================
   01. STORAGE CONFIG
========================================================= */

const STORAGE_KEY = "scribbles_notes";

const STORAGE_VERSION = "1.4.0";


/* =========================================================
   02. GET STORAGE DATA
========================================================= */

function getStorageData() {

    try {

        const stored =
            localStorage.getItem(STORAGE_KEY);


        /* No existing data */

        if (!stored) {

            return {
                version: STORAGE_VERSION,
                notes: []
            };

        }


        const parsed =
            JSON.parse(stored);


        /* -------------------------------------------------
           OLD FORMAT SUPPORT
           If previous version stored an array directly,
           automatically migrate it.
        ------------------------------------------------- */

        if (Array.isArray(parsed)) {

            const migratedNotes =
                parsed.map(
                    normalizeNote
                );


            const migratedData = {

                version:
                    STORAGE_VERSION,

                notes:
                    migratedNotes

            };


            saveStorageData(
                migratedData
            );


            return migratedData;

        }


        /* -------------------------------------------------
           CURRENT FORMAT
        ------------------------------------------------- */

        if (
            parsed &&
            Array.isArray(parsed.notes)
        ) {

            return {

                version:
                    parsed.version ||
                    STORAGE_VERSION,

                notes:
                    parsed.notes.map(
                        normalizeNote
                    )

            };

        }


        /* Invalid storage */

        return {

            version:
                STORAGE_VERSION,

            notes: []

        };

    }

    catch (error) {

        console.error(
            "Scribbles: Failed to read localStorage.",
            error
        );


        return {

            version:
                STORAGE_VERSION,

            notes: []

        };

    }

}


/* =========================================================
   03. SAVE STORAGE DATA
========================================================= */

function saveStorageData(data) {

    try {

        localStorage.setItem(

            STORAGE_KEY,

            JSON.stringify({

                version:
                    STORAGE_VERSION,

                notes:
                    data.notes

            })

        );


        return true;

    }

    catch (error) {

        console.error(
            "Scribbles: Failed to save localStorage.",
            error
        );


        return false;

    }

}


/* =========================================================
   04. NORMALIZE NOTE
========================================================= */

function normalizeNote(note) {

    if (!note) {

        return null;

    }


    const now =
        new Date().toISOString();


    return {

        id:
            note.id ||
            generateId(),


        title:
            String(
                note.title || ""
            ).trim(),


        content:
            String(
                note.content || ""
            ).trim(),


        /* ---------------------------------------------
           Editor formatting
        --------------------------------------------- */

        font:
            note.font ||
            "manrope",


        color:
            note.color ||
            "default",


        fontSize:
            note.fontSize ??
            "14",


        textColor:
            note.textColor ??
            "default",


        letterSpacing:
            note.letterSpacing ??
            "0",


        lineSpacing:
            note.lineSpacing ??
            "1.8",


        /* ---------------------------------------------
           Timestamps
        --------------------------------------------- */

        createdAt:
            note.createdAt ||
            now,


        updatedAt:
            note.updatedAt ||
            now

    };

}


/* =========================================================
   05. GET NOTES
========================================================= */

export function getNotes() {

    const data =
        getStorageData();


    return data.notes.filter(
        note => note !== null
    );

}


/* =========================================================
   06. GET SINGLE NOTE
========================================================= */

export function getNoteById(id) {

    const notes =
        getNotes();


    return (
        notes.find(
            note => note.id === id
        ) || null
    );

}


/* =========================================================
   07. CREATE NOTE
========================================================= */

export function createNote(
    title,
    content,
    font = "manrope",
    color = "default",
    formatting = {}
) {

    const data =
        getStorageData();


    const now =
        new Date().toISOString();


    const note = {

        id:
            generateId(),


        title:
            String(
                title || ""
            ).trim(),


        content:
            String(
                content || ""
            ).trim(),


        font:
            font ||
            "manrope",


        color:
            color ||
            "default",


        fontSize:
            formatting.fontSize ??
            "14",


        textColor:
            formatting.textColor ??
            "default",


        letterSpacing:
            formatting.letterSpacing ??
            "0",


        lineSpacing:
            formatting.lineSpacing ??
            "1.8",


        createdAt:
            now,


        updatedAt:
            now

    };


    data.notes.unshift(
        note
    );


    saveStorageData(
        data
    );


    return note;

}


/* =========================================================
   08. UPDATE NOTE
========================================================= */

export function updateNote(
    id,
    title,
    content,
    font = "manrope",
    color = "default",
    formatting = {}
) {

    const data =
        getStorageData();


    const index =
        data.notes.findIndex(
            note =>
                note.id === id
        );


    if (index === -1) {

        return null;

    }


    const existingNote =
        data.notes[index];


    data.notes[index] = {

        ...existingNote,


        title:
            String(
                title || ""
            ).trim(),


        content:
            String(
                content || ""
            ).trim(),


        font:
            font ||
            existingNote.font ||
            "manrope",


        color:
            color ||
            existingNote.color ||
            "default",


        fontSize:
            formatting.fontSize ??
            existingNote.fontSize ??
            "14",


        textColor:
            formatting.textColor ??
            existingNote.textColor ??
            "default",


        letterSpacing:
            formatting.letterSpacing ??
            existingNote.letterSpacing ??
            "0",


        lineSpacing:
            formatting.lineSpacing ??
            existingNote.lineSpacing ??
            "1.8",


        updatedAt:
            new Date().toISOString()

    };


    saveStorageData(
        data
    );


    return data.notes[index];

}


/* =========================================================
   09. DELETE NOTE
========================================================= */

export function deleteNote(id) {

    const data =
        getStorageData();


    const originalLength =
        data.notes.length;


    data.notes =
        data.notes.filter(
            note =>
                note.id !== id
        );


    if (
        data.notes.length ===
        originalLength
    ) {

        return false;

    }


    saveStorageData(
        data
    );


    return true;

}


/* =========================================================
   10. SEARCH NOTES
========================================================= */

export function searchNotes(query) {

    const notes =
        getNotes();


    const normalizedQuery =
        String(
            query || ""
        )
        .trim()
        .toLowerCase();


    if (!normalizedQuery) {

        return notes;

    }


    return notes.filter(
        note => {

            const title =
                String(
                    note.title || ""
                ).toLowerCase();


            const content =
                String(
                    note.content || ""
                ).toLowerCase();


            return (
                title.includes(
                    normalizedQuery
                ) ||

                content.includes(
                    normalizedQuery
                )
            );

        }
    );

}


/* =========================================================
   11. CLEAR ALL NOTES
   Optional utility for development/testing
========================================================= */

export function clearAllNotes() {

    const data = {

        version:
            STORAGE_VERSION,

        notes: []

    };


    return saveStorageData(
        data
    );

}


/* =========================================================
   12. STORAGE VERSION
========================================================= */

export function getStorageVersion() {

    return STORAGE_VERSION;

}


/* =========================================================
   13. GENERATE ID
========================================================= */

function generateId() {

    return (

        Date.now().toString(36) +

        "-" +

        Math.random()
            .toString(36)
            .slice(2, 10)

    );

}