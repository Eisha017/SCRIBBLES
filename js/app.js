/* =========================================================
   SCRIBBLES
   APPLICATION LOGIC
   VERSION 1.4.0
========================================================= */

"use strict";


/* =========================================================
   STORAGE
========================================================= */

const STORAGE_KEY = "scribbles_notes";
const STORAGE_VERSION = "1.4.0";


/* =========================================================
   STATE
========================================================= */

let notes = [];
let editingNoteId = null;
let deletingNoteId = null;

let currentTextColor = "default";
let currentView = "all";
let searchQuery = "";

let toastTimer = null;


/* =========================================================
   INITIALIZATION
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeApp();

    }
);


function initializeApp() {

    cacheElements();

    loadNotes();

    setupEvents();

    renderNotes();

    hideSplash();

}


/* =========================================================
   DOM ELEMENTS
========================================================= */

let splashScreen;

let sidebar;
let sidebarToggle;
let sidebarClose;

let navItems;

let searchContainer;
let searchToggle;
let searchInput;
let searchClear;

let notesGrid;
let emptyState;
let noResults;
let noteCount;
let notesSubtitle;

let createNoteBtn;
let emptyCreateBtn;

let noteModal;
let deleteModal;

let closeModalBtn;
let cancelBtn;
let noteForm;

let modalTitle;
let saveButtonText;

let noteTitle;
let noteContent;

let characterCount;
let titleError;
let contentError;

let fontSelector;
let fontSizeSelector;

let letterSpacingSelector;
let lineSpacingSelector;

let colorPickerBtn;
let colorPreview;
let colorMenu;
let colorOptions;

let boldBtn;
let italicBtn;
let underlineBtn;

let cancelDeleteBtn;
let confirmDeleteBtn;

let toast;
let toastMessage;


/* =========================================================
   CACHE DOM ELEMENTS
========================================================= */

function cacheElements() {

    splashScreen =
        document.getElementById(
            "splashScreen"
        );


    sidebar =
        document.getElementById(
            "sidebar"
        );


    sidebarToggle =
        document.getElementById(
            "sidebarToggle"
        );


    sidebarClose =
        document.getElementById(
            "sidebarClose"
        );


    navItems =
        document.querySelectorAll(
            ".nav-item"
        );


    /* SEARCH */

    searchContainer =
        document.getElementById(
            "searchContainer"
        );


    searchToggle =
        document.getElementById(
            "searchToggle"
        );


    searchInput =
        document.getElementById(
            "searchInput"
        );


    searchClear =
        document.getElementById(
            "searchClear"
        );


    /* NOTES */

    notesGrid =
        document.getElementById(
            "notesGrid"
        );


    emptyState =
        document.getElementById(
            "emptyState"
        );


    noResults =
        document.getElementById(
            "noResults"
        );


    noteCount =
        document.getElementById(
            "noteCount"
        );


    notesSubtitle =
        document.getElementById(
            "notesSubtitle"
        );


    /* CREATE */

    createNoteBtn =
        document.getElementById(
            "createNoteBtn"
        );


    emptyCreateBtn =
        document.getElementById(
            "emptyCreateBtn"
        );


    /* MODALS */

    noteModal =
        document.getElementById(
            "noteModal"
        );


    deleteModal =
        document.getElementById(
            "deleteModal"
        );


    closeModalBtn =
        document.getElementById(
            "closeModalBtn"
        );


    cancelBtn =
        document.getElementById(
            "cancelBtn"
        );


    noteForm =
        document.getElementById(
            "noteForm"
        );


    /* MODAL TEXT */

    modalTitle =
        document.getElementById(
            "modalTitle"
        );


    saveButtonText =
        document.getElementById(
            "saveButtonText"
        );


    /* NOTE INPUTS */

    noteTitle =
        document.getElementById(
            "noteTitle"
        );


    noteContent =
        document.getElementById(
            "noteContent"
        );


    characterCount =
        document.getElementById(
            "characterCount"
        );


    titleError =
        document.getElementById(
            "titleError"
        );


    contentError =
        document.getElementById(
            "contentError"
        );


    /* EDITOR */

    fontSelector =
        document.getElementById(
            "fontSelector"
        );


    fontSizeSelector =
        document.getElementById(
            "fontSizeSelector"
        );


    letterSpacingSelector =
        document.getElementById(
            "letterSpacingSelector"
        );


    lineSpacingSelector =
        document.getElementById(
            "lineSpacingSelector"
        );


    /* COLOR */

    colorPickerBtn =
        document.getElementById(
            "colorPickerBtn"
        );


    colorPreview =
        document.getElementById(
            "colorPreview"
        );


    colorMenu =
        document.getElementById(
            "colorMenu"
        );


    colorOptions =
        document.querySelectorAll(
            ".color-option"
        );


    /* FORMATTING */

    boldBtn =
        document.getElementById(
            "boldBtn"
        );


    italicBtn =
        document.getElementById(
            "italicBtn"
        );


    underlineBtn =
        document.getElementById(
            "underlineBtn"
        );


    /* DELETE */

    cancelDeleteBtn =
        document.getElementById(
            "cancelDeleteBtn"
        );


    confirmDeleteBtn =
        document.getElementById(
            "confirmDeleteBtn"
        );


    /* TOAST */

    toast =
        document.getElementById(
            "toast"
        );


    toastMessage =
        document.getElementById(
            "toastMessage"
        );

}


/* =========================================================
   SPLASH
========================================================= */

function hideSplash() {

    if (!splashScreen) {
        return;
    }


    setTimeout(
        () => {

            splashScreen.classList.add(
                "hide"
            );

        },
        1500
    );

}


/* =========================================================
   EVENTS
========================================================= */

function setupEvents() {


    /* =====================================================
       SIDEBAR
    ====================================================== */

    if (sidebarToggle) {

        sidebarToggle.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                openSidebar();

            }
        );

    }


    if (sidebarClose) {

        sidebarClose.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                closeSidebar();

            }
        );

    }


    /* =====================================================
       SEARCH
    ====================================================== */

    if (searchToggle) {

        searchToggle.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                toggleSearch();

            }
        );

    }


    if (searchInput) {

        searchInput.addEventListener(
            "input",
            () => {

                searchQuery =
                    searchInput.value
                        .trim()
                        .toLowerCase();

                renderNotes();

            }
        );

    }


    if (searchClear) {

        searchClear.addEventListener(
            "click",
            () => {

                clearSearch();

            }
        );

    }


    /* =====================================================
       CREATE NOTE
    ====================================================== */

    if (createNoteBtn) {

        createNoteBtn.addEventListener(
            "click",
            openCreateModal
        );

    }


    if (emptyCreateBtn) {

        emptyCreateBtn.addEventListener(
            "click",
            openCreateModal
        );

    }


    /* =====================================================
       NOTE MODAL
    ====================================================== */

    if (closeModalBtn) {

        closeModalBtn.addEventListener(
            "click",
            closeNoteModal
        );

    }


    if (cancelBtn) {

        cancelBtn.addEventListener(
            "click",
            closeNoteModal
        );

    }


    if (noteModal) {

        noteModal.addEventListener(
            "click",
            (event) => {

                if (
                    event.target ===
                    noteModal
                ) {

                    closeNoteModal();

                }

            }
        );

    }


    /* =====================================================
       FORM
    ====================================================== */

    if (noteForm) {

        noteForm.addEventListener(
            "submit",
            handleNoteSubmit
        );

    }


    if (noteContent) {

        noteContent.addEventListener(
            "input",
            updateCharacterCount
        );

    }


    /* =====================================================
       EDITOR
    ====================================================== */

    if (fontSelector) {

        fontSelector.addEventListener(
            "change",
            applyEditorStyles
        );

    }


    if (fontSizeSelector) {

        fontSizeSelector.addEventListener(
            "change",
            applyEditorStyles
        );

    }


    if (letterSpacingSelector) {

        letterSpacingSelector.addEventListener(
            "change",
            applyEditorStyles
        );

    }


    if (lineSpacingSelector) {

        lineSpacingSelector.addEventListener(
            "change",
            applyEditorStyles
        );

    }


    /* =====================================================
       COLOR
    ====================================================== */

    if (colorPickerBtn) {

        colorPickerBtn.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                toggleColorMenu();

            }
        );

    }


    colorOptions.forEach(
        option => {

            option.addEventListener(
                "click",
                () => {

                    currentTextColor =
                        option.dataset.color ||
                        "default";

                    updateColorPreview();

                    closeColorMenu();

                    applyEditorStyles();

                }
            );

        }
    );


    /* =====================================================
       BASIC FORMATTING
    ====================================================== */

    if (boldBtn) {

        boldBtn.addEventListener(
            "click",
            () => {

                toggleFormatting(
                    "bold",
                    boldBtn
                );

            }
        );

    }


    if (italicBtn) {

        italicBtn.addEventListener(
            "click",
            () => {

                toggleFormatting(
                    "italic",
                    italicBtn
                );

            }
        );

    }


    if (underlineBtn) {

        underlineBtn.addEventListener(
            "click",
            () => {

                toggleFormatting(
                    "underline",
                    underlineBtn
                );

            }
        );

    }


    /* =====================================================
       DELETE
    ====================================================== */

    if (cancelDeleteBtn) {

        cancelDeleteBtn.addEventListener(
            "click",
            closeDeleteModal
        );

    }


    if (confirmDeleteBtn) {

        confirmDeleteBtn.addEventListener(
            "click",
            confirmDelete
        );

    }


    /* =====================================================
       NAVIGATION
    ====================================================== */

    navItems.forEach(
        item => {

            item.addEventListener(
                "click",
                () => {

                    navItems.forEach(
                        nav =>
                            nav.classList.remove(
                                "active"
                            )
                    );


                    item.classList.add(
                        "active"
                    );


                    currentView =
                        item.dataset.view ||
                        "all";


                    closeSidebar();


                    renderNotes();

                }
            );

        }
    );


    /* =====================================================
       GLOBAL CLICK
    ====================================================== */

    document.addEventListener(
        "click",
        (event) => {


            /* SIDEBAR */

            if (
                sidebar &&
                sidebar.classList.contains(
                    "open"
                ) &&
                !event.target.closest(
                    ".sidebar"
                ) &&
                !event.target.closest(
                    ".sidebar-toggle"
                )
            ) {

                closeSidebar();

            }


            /* COLOR MENU */

            if (
                colorMenu &&
                !event.target.closest(
                    ".color-picker-wrapper"
                )
            ) {

                closeColorMenu();

            }

        }
    );


    /* =====================================================
       KEYBOARD
    ====================================================== */

    document.addEventListener(
        "keydown",
        handleKeyboard
    );

}


/* =========================================================
   SIDEBAR
========================================================= */

function openSidebar() {

    if (!sidebar) {
        return;
    }


    sidebar.classList.add(
        "open"
    );


    sidebar.setAttribute(
        "aria-hidden",
        "false"
    );


    if (sidebarToggle) {

        sidebarToggle.setAttribute(
            "aria-label",
            "Close sidebar"
        );

    }

}


function closeSidebar() {

    if (!sidebar) {
        return;
    }


    sidebar.classList.remove(
        "open"
    );


    sidebar.setAttribute(
        "aria-hidden",
        "true"
    );


    if (sidebarToggle) {

        sidebarToggle.setAttribute(
            "aria-label",
            "Open sidebar"
        );

    }

}


/* =========================================================
   SEARCH
========================================================= */

function toggleSearch() {

    if (!searchContainer) {
        return;
    }


    const isOpen =
        searchContainer.classList.toggle(
            "open"
        );


    if (
        isOpen &&
        searchInput
    ) {

        setTimeout(
            () => {

                searchInput.focus();

            },
            200
        );

    }

}


function closeSearch() {

    if (!searchContainer) {
        return;
    }


    searchContainer.classList.remove(
        "open"
    );

}


function clearSearch() {

    if (searchInput) {

        searchInput.value = "";

    }


    searchQuery = "";


    renderNotes();


    if (searchInput) {

        searchInput.focus();

    }

}


/* =========================================================
   STORAGE
========================================================= */

function loadNotes() {

    try {

        const stored =
            localStorage.getItem(
                STORAGE_KEY
            );


        if (!stored) {

            notes = [];

            saveNotes();

            return;

        }


        const parsed =
            JSON.parse(
                stored
            );


        /* OLD ARRAY FORMAT */

        if (
            Array.isArray(parsed)
        ) {

            notes =
                parsed
                    .map(normalizeNote)
                    .filter(Boolean);

            saveNotes();

            return;

        }


        /* CURRENT FORMAT */

        if (
            parsed &&
            Array.isArray(
                parsed.notes
            )
        ) {

            notes =
                parsed.notes
                    .map(normalizeNote)
                    .filter(Boolean);

            return;

        }


        notes = [];

    }

    catch (error) {

        console.error(
            "Scribbles storage error:",
            error
        );

        notes = [];

    }

}


function saveNotes() {

    try {

        localStorage.setItem(

            STORAGE_KEY,

            JSON.stringify({

                version:
                    STORAGE_VERSION,

                notes:
                    notes

            })

        );

    }

    catch (error) {

        console.error(
            "Scribbles save error:",
            error
        );

        showToast(
            "Unable to save notes."
        );

    }

}


/* =========================================================
   NORMALIZE NOTE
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
            ),


        font:
            note.font ||
            "manrope",


        color:
            note.color ||
            "default",


        fontSize:
            note.fontSize ||
            "normal",


        textColor:
            note.textColor ||
            "default",


        letterSpacing:
            note.letterSpacing ||
            "normal",


        lineSpacing:
            note.lineSpacing ||
            "normal",


        bold:
            Boolean(
                note.bold
            ),


        italic:
            Boolean(
                note.italic
            ),


        underline:
            Boolean(
                note.underline
            ),


        /* FAVORITE */

        favorite:
            Boolean(
                note.favorite
            ),


        createdAt:
            note.createdAt ||
            now,


        updatedAt:
            note.updatedAt ||
            now

    };

}


/* =========================================================
   RENDER NOTES
========================================================= */

function renderNotes() {

    if (!notesGrid) {
        return;
    }


    let visibleNotes =
        [...notes];


    /* =====================================================
       VIEW FILTER
    ====================================================== */

    if (
        currentView ===
        "recent"
    ) {

        visibleNotes.sort(
            (a, b) =>
                new Date(
                    b.updatedAt
                ) -
                new Date(
                    a.updatedAt
                )
        );


        visibleNotes =
            visibleNotes.slice(
                0,
                5
            );

    }


    if (
        currentView ===
        "favorites"
    ) {

        visibleNotes =
            visibleNotes.filter(
                note =>
                    note.favorite ===
                    true
            );

    }


    /* =====================================================
       SEARCH FILTER
    ====================================================== */

    if (searchQuery) {

        visibleNotes =
            visibleNotes.filter(
                note => {

                    const title =
                        String(
                            note.title ||
                            ""
                        ).toLowerCase();


                    const content =
                        String(
                            note.content ||
                            ""
                        ).toLowerCase();


                    return (

                        title.includes(
                            searchQuery
                        ) ||

                        content.includes(
                            searchQuery
                        )

                    );

                }
            );

    }


    /* =====================================================
       COUNT
    ====================================================== */

    updateNoteCount(
        visibleNotes.length
    );


    /* =====================================================
       CLEAR GRID
    ====================================================== */

    notesGrid.innerHTML = "";


    /* =====================================================
       CASE 1
       ABSOLUTELY NO NOTES EXIST
    ====================================================== */

    if (
        notes.length === 0
    ) {

        showEmptyState();

        hideNoResults();


        if (notesSubtitle) {

            notesSubtitle.textContent =
                "Start capturing your thoughts, ideas and reminders.";

        }


        return;

    }


    /* =====================================================
       CASE 2
       SEARCH ACTIVE BUT NOTHING FOUND
    ====================================================== */

    if (
        searchQuery &&
        visibleNotes.length === 0
    ) {

        hideEmptyState();

        showNoResults();


        if (notesSubtitle) {

            notesSubtitle.textContent =
                "Try searching with another title or keyword.";

        }


        return;

    }


    /* =====================================================
       HIDE BOTH EMPTY STATES
    ====================================================== */

    hideEmptyState();

    hideNoResults();


    /* =====================================================
       CASE 3
       FAVORITES / RECENT EMPTY
    ====================================================== */

    if (
        visibleNotes.length === 0
    ) {

        if (notesSubtitle) {

            if (
                currentView ===
                "favorites"
            ) {

                notesSubtitle.textContent =
                    "No favorite notes yet.";

            }

            else if (
                currentView ===
                "recent"
            ) {

                notesSubtitle.textContent =
                    "No recent notes yet.";

            }

            else {

                notesSubtitle.textContent =
                    "Your thoughts, organized in one place.";

            }

        }


        return;

    }


    /* =====================================================
       NORMAL NOTES
    ====================================================== */

    if (notesSubtitle) {

        notesSubtitle.textContent =
            "Your thoughts, organized in one place.";

    }


    /* =====================================================
       CREATE CARDS
    ====================================================== */

    visibleNotes.forEach(
        note => {

            notesGrid.appendChild(
                createNoteCard(
                    note
                )
            );

        }
    );

}


/* =========================================================
   EMPTY STATE HELPERS
========================================================= */

function showEmptyState() {

    if (emptyState) {

        emptyState.hidden =
            false;

    }


    if (noResults) {

        noResults.hidden =
            true;

    }

}


function hideEmptyState() {

    if (emptyState) {

        emptyState.hidden =
            true;

    }

}


function showNoResults() {

    if (noResults) {

        noResults.hidden =
            false;

    }

}


function hideNoResults() {

    if (noResults) {

        noResults.hidden =
            true;

    }

}


/* =========================================================
   NOTE COUNT
========================================================= */

function updateNoteCount(
    count
) {

    if (noteCount) {

        noteCount.textContent =
            count;

    }

}


/* =========================================================
   NOTE CARD
========================================================= */

function createNoteCard(
    note
) {

    const card =
        document.createElement(
            "article"
        );


    card.className =
        "note-card";


    /* =====================================================
       NOTE BACKGROUND COLOR
    ====================================================== */

    if (
        note.color &&
        note.color !==
            "default"
    ) {

        card.classList.add(
            `color-${note.color}`
        );

    }


    /* =====================================================
       TITLE
    ====================================================== */

    const title =
        document.createElement(
            "h3"
        );


    title.className =
        "note-card-title";


    title.textContent =
        note.title ||
        "Untitled Note";


    /* =====================================================
       CONTENT
    ====================================================== */

    const content =
        document.createElement(
            "p"
        );


    content.className =
        "note-card-content";


    content.textContent =
        note.content ||
        "No content";


    /* =====================================================
       APPLY FORMATTING
    ====================================================== */

    applyCardFormatting(
        content,
        note
    );


    /* =====================================================
       FOOTER
    ====================================================== */

    const footer =
        document.createElement(
            "div"
        );


    footer.className =
        "note-card-footer";


    /* DATE */

    const date =
        document.createElement(
            "span"
        );


    date.className =
        "note-card-date";


    date.textContent =
        formatDate(
            note.updatedAt
        );


    /* =====================================================
       ACTIONS
    ====================================================== */

    const actions =
        document.createElement(
            "div"
        );


    actions.className =
        "note-card-actions";


    /* =====================================================
       FAVORITE
    ====================================================== */

    const favoriteBtn =
        document.createElement(
            "button"
        );


    favoriteBtn.className =
        "note-action-btn favorite";


    favoriteBtn.type =
        "button";


    favoriteBtn.title =
        note.favorite
            ? "Remove from favorites"
            : "Add to favorites";


    favoriteBtn.setAttribute(
        "aria-label",
        note.favorite
            ? "Remove from favorites"
            : "Add to favorites"
    );


    favoriteBtn.textContent =
        note.favorite
            ? "★"
            : "☆";


    favoriteBtn.classList.toggle(
        "active",
        note.favorite
    );


    favoriteBtn.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();

            toggleFavorite(
                note.id
            );

        }
    );


    /* =====================================================
       EDIT
    ====================================================== */

    const edit =
        document.createElement(
            "button"
        );


    edit.className =
        "note-action-btn";


    edit.type =
        "button";


    edit.title =
        "Edit note";


    edit.setAttribute(
        "aria-label",
        "Edit note"
    );


    edit.textContent =
        "✎";


    edit.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();

            openEditModal(
                note.id
            );

        }
    );


    /* =====================================================
       DELETE
    ====================================================== */

    const deleteBtn =
        document.createElement(
            "button"
        );


    deleteBtn.className =
        "note-action-btn delete";


    deleteBtn.type =
        "button";


    deleteBtn.title =
        "Delete note";


    deleteBtn.setAttribute(
        "aria-label",
        "Delete note"
    );


    deleteBtn.textContent =
        "⌫";


    deleteBtn.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();

            openDeleteModal(
                note.id
            );

        }
    );


    /* =====================================================
       APPEND ACTIONS
    ====================================================== */

    actions.append(
        favoriteBtn,
        edit,
        deleteBtn
    );


    footer.append(
        date,
        actions
    );


    /* =====================================================
       APPEND CARD
    ====================================================== */

    card.append(
        title,
        content,
        footer
    );


    /* =====================================================
       CARD CLICK = EDIT
    ====================================================== */

    card.addEventListener(
        "click",
        () => {

            openEditModal(
                note.id
            );

        }
    );


    return card;

}


/* =========================================================
   FAVORITES
========================================================= */

function toggleFavorite(
    id
) {

    const note =
        notes.find(
            item =>
                item.id === id
        );


    if (!note) {
        return;
    }


    note.favorite =
        !note.favorite;


    saveNotes();


    showToast(
        note.favorite
            ? "Added to favorites."
            : "Removed from favorites."
    );


    renderNotes();

}


/* =========================================================
   CARD FORMATTING
========================================================= */

function applyCardFormatting(
    element,
    note
) {

    const fonts = {

        manrope:
            "Manrope, sans-serif",

        inter:
            "Inter, sans-serif",

        "dm-sans":
            "DM Sans, sans-serif",

        poppins:
            "Poppins, sans-serif",

        merriweather:
            "Merriweather, serif",

        lobster:
            "Lobster, cursive",

        dancing:
            "Dancing Script, cursive",

        caveat:
            "Caveat, cursive",

        pacifico:
            "Pacifico, cursive",

        mono:
            "JetBrains Mono, monospace"

    };


    const sizes = {

        small:
            "12px",

        normal:
            "13px",

        medium:
            "15px",

        large:
            "17px",

        xl:
            "20px",

        display:
            "25px"

    };


    const colors = {

        default:
            "#f5f6fb",

        lavender:
            "#b8b2ff",

        blue:
            "#78bfff",

        green:
            "#78d9a8",

        peach:
            "#ffb991",

        rose:
            "#ff8fa8",

        white:
            "#ffffff",

        gray:
            "#a7adbd",

        yellow:
            "#f3d46b",

        cyan:
            "#67d9e8"

    };


    const letterSpacing = {

        tight:
            "-0.03em",

        normal:
            "0",

        wide:
            "0.06em",

        "extra-wide":
            "0.12em"

    };


    const lineSpacing = {

        compact:
            "1.4",

        normal:
            "1.8",

        relaxed:
            "2.05",

        spacious:
            "2.4"

    };


    element.style.fontFamily =
        fonts[note.font] ||
        fonts.manrope;


    element.style.fontSize =
        sizes[note.fontSize] ||
        sizes.normal;


    element.style.color =
        colors[note.textColor] ||
        colors.default;


    element.style.letterSpacing =
        letterSpacing[
            note.letterSpacing
        ] ||
        "0";


    element.style.lineHeight =
        lineSpacing[
            note.lineSpacing
        ] ||
        "1.8";


    element.style.fontWeight =
        note.bold
            ? "700"
            : "400";


    element.style.fontStyle =
        note.italic
            ? "italic"
            : "normal";


    element.style.textDecoration =
        note.underline
            ? "underline"
            : "none";

}


/* =========================================================
   CREATE MODAL
========================================================= */

function openCreateModal() {

    editingNoteId =
        null;


    if (modalTitle) {

        modalTitle.textContent =
            "Create Note";

    }


    if (saveButtonText) {

        saveButtonText.textContent =
            "Save Note";

    }


    if (noteForm) {

        noteForm.reset();

    }


    clearErrors();


    currentTextColor =
        "default";


    resetEditor();


    if (noteModal) {

        noteModal.hidden =
            false;

    }


    setTimeout(
        () => {

            if (noteTitle) {

                noteTitle.focus();

            }

        },
        50
    );

}


/* =========================================================
   EDIT MODAL
========================================================= */

function openEditModal(
    id
) {

    const note =
        notes.find(
            item =>
                item.id === id
        );


    if (!note) {
        return;
    }


    editingNoteId =
        id;


    if (modalTitle) {

        modalTitle.textContent =
            "Edit Note";

    }


    if (saveButtonText) {

        saveButtonText.textContent =
            "Update Note";

    }


    noteTitle.value =
        note.title;


    noteContent.value =
        note.content;


    fontSelector.value =
        note.font ||
        "manrope";


    fontSizeSelector.value =
        note.fontSize ||
        "normal";


    letterSpacingSelector.value =
        note.letterSpacing ||
        "normal";


    lineSpacingSelector.value =
        note.lineSpacing ||
        "normal";


    currentTextColor =
        note.textColor ||
        "default";


    boldBtn.classList.toggle(
        "active",
        Boolean(
            note.bold
        )
    );


    italicBtn.classList.toggle(
        "active",
        Boolean(
            note.italic
        )
    );


    underlineBtn.classList.toggle(
        "active",
        Boolean(
            note.underline
        )
    );


    updateColorPreview();

    applyEditorStyles();

    updateCharacterCount();

    clearErrors();


    if (noteModal) {

        noteModal.hidden =
            false;

    }

}


/* =========================================================
   CLOSE NOTE MODAL
========================================================= */

function closeNoteModal() {

    if (noteModal) {

        noteModal.hidden =
            true;

    }


    editingNoteId =
        null;


    closeColorMenu();

    clearErrors();

}


/* =========================================================
   SUBMIT NOTE
========================================================= */

function handleNoteSubmit(
    event
) {

    event.preventDefault();


    const title =
        noteTitle.value.trim();


    const content =
        noteContent.value.trim();


    let valid =
        true;


    clearErrors();


    /* TITLE VALIDATION */

    if (!title) {

        titleError.textContent =
            "Please enter a note title.";

        valid =
            false;

    }


    /* CONTENT VALIDATION */

    if (!content) {

        contentError.textContent =
            "Please write something in your note.";

        valid =
            false;

    }


    if (!valid) {
        return;
    }


    const now =
        new Date().toISOString();


    const formatting = {

        font:
            fontSelector.value,

        fontSize:
            fontSizeSelector.value,

        textColor:
            currentTextColor,

        letterSpacing:
            letterSpacingSelector.value,

        lineSpacing:
            lineSpacingSelector.value,

        bold:
            boldBtn.classList.contains(
                "active"
            ),

        italic:
            italicBtn.classList.contains(
                "active"
            ),

        underline:
            underlineBtn.classList.contains(
                "active"
            )

    };


    /* =====================================================
       UPDATE EXISTING NOTE
    ====================================================== */

    if (editingNoteId) {

        const index =
            notes.findIndex(
                note =>
                    note.id ===
                    editingNoteId
            );


        if (index !== -1) {

            notes[index] = {

                ...notes[index],

                title,

                content,

                ...formatting,

                updatedAt:
                    now

            };


            saveNotes();


            showToast(
                "Note updated."
            );

        }

    }


    /* =====================================================
       CREATE NEW NOTE
    ====================================================== */

    else {

        const newNote = {

            id:
                generateId(),

            title,

            content,

            ...formatting,

            color:
                "default",

            favorite:
                false,

            createdAt:
                now,

            updatedAt:
                now

        };


        notes.unshift(
            newNote
        );


        saveNotes();


        showToast(
            "Note saved."
        );

    }


    closeNoteModal();

    renderNotes();

}


/* =========================================================
   EDITOR STYLES
========================================================= */

function applyEditorStyles() {

    if (!noteContent) {
        return;
    }


    const fonts = [

        "font-manrope",
        "font-inter",
        "font-dm-sans",
        "font-poppins",
        "font-merriweather",
        "font-lobster",
        "font-dancing",
        "font-caveat",
        "font-pacifico",
        "font-mono"

    ];


    noteContent.classList.remove(
        ...fonts
    );


    noteContent.classList.add(
        `font-${fontSelector.value}`
    );


    const sizes = {

        small:
            "12px",

        normal:
            "13px",

        medium:
            "15px",

        large:
            "17px",

        xl:
            "20px",

        display:
            "25px"

    };


    noteContent.style.fontSize =
        sizes[
            fontSizeSelector.value
        ] ||
        "13px";


    const letterSpacing = {

        tight:
            "-0.03em",

        normal:
            "0",

        wide:
            "0.06em",

        "extra-wide":
            "0.12em"

    };


    noteContent.style.letterSpacing =
        letterSpacing[
            letterSpacingSelector.value
        ] ||
        "0";


    const lineSpacing = {

        compact:
            "1.4",

        normal:
            "1.8",

        relaxed:
            "2.05",

        spacious:
            "2.4"

    };


    noteContent.style.lineHeight =
        lineSpacing[
            lineSpacingSelector.value
        ] ||
        "1.8";


    const colors = {

        default:
            "#f5f6fb",

        lavender:
            "#b8b2ff",

        blue:
            "#78bfff",

        green:
            "#78d9a8",

        peach:
            "#ffb991",

        rose:
            "#ff8fa8",

        white:
            "#ffffff",

        gray:
            "#a7adbd",

        yellow:
            "#f3d46b",

        cyan:
            "#67d9e8"

    };


    noteContent.style.color =
        colors[
            currentTextColor
        ] ||
        colors.default;

}


/* =========================================================
   RESET EDITOR
========================================================= */

function resetEditor() {

    fontSelector.value =
        "manrope";


    fontSizeSelector.value =
        "normal";


    letterSpacingSelector.value =
        "normal";


    lineSpacingSelector.value =
        "normal";


    currentTextColor =
        "default";


    boldBtn.classList.remove(
        "active"
    );


    italicBtn.classList.remove(
        "active"
    );


    underlineBtn.classList.remove(
        "active"
    );


    updateColorPreview();

    applyEditorStyles();

    updateCharacterCount();

}


/* =========================================================
   FORMATTING
========================================================= */

function toggleFormatting(
    type,
    button
) {

    button.classList.toggle(
        "active"
    );


    if (
        type ===
        "bold"
    ) {

        noteContent.style.fontWeight =
            button.classList.contains(
                "active"
            )
                ? "700"
                : "400";

    }


    if (
        type ===
        "italic"
    ) {

        noteContent.style.fontStyle =
            button.classList.contains(
                "active"
            )
                ? "italic"
                : "normal";

    }


    if (
        type ===
        "underline"
    ) {

        noteContent.style.textDecoration =
            button.classList.contains(
                "active"
            )
                ? "underline"
                : "none";

    }


    noteContent.focus();

}


/* =========================================================
   COLOR PREVIEW
========================================================= */

function updateColorPreview() {

    if (!colorPreview) {
        return;
    }


    const colors = {

        default:
            "#f5f6fb",

        lavender:
            "#9a91ff",

        blue:
            "#69b7ff",

        green:
            "#6fd6a3",

        peach:
            "#ffb58a",

        rose:
            "#ff7f9c",

        white:
            "#ffffff",

        gray:
            "#a7adbd",

        yellow:
            "#f3d46b",

        cyan:
            "#67d9e8"

    };


    colorPreview.style.background =
        colors[
            currentTextColor
        ] ||
        colors.default;


    colorOptions.forEach(
        option => {

            option.classList.toggle(
                "selected",

                option.dataset.color ===
                currentTextColor
            );

        }
    );

}


/* =========================================================
   COLOR MENU
========================================================= */

function toggleColorMenu() {

    if (!colorMenu) {
        return;
    }


    colorMenu.hidden =
        !colorMenu.hidden;


    colorPickerBtn.setAttribute(
        "aria-expanded",
        String(
            !colorMenu.hidden
        )
    );

}


function closeColorMenu() {

    if (!colorMenu) {
        return;
    }


    colorMenu.hidden =
        true;


    if (colorPickerBtn) {

        colorPickerBtn.setAttribute(
            "aria-expanded",
            "false"
        );

    }

}


/* =========================================================
   CHARACTER COUNT
========================================================= */

function updateCharacterCount() {

    if (
        !noteContent ||
        !characterCount
    ) {

        return;

    }


    characterCount.textContent =
        `${noteContent.value.length} characters`;

}


/* =========================================================
   DELETE
========================================================= */

function openDeleteModal(
    id
) {

    deletingNoteId =
        id;


    if (deleteModal) {

        deleteModal.hidden =
            false;

    }

}


function closeDeleteModal() {

    if (deleteModal) {

        deleteModal.hidden =
            true;

    }


    deletingNoteId =
        null;

}


function confirmDelete() {

    if (!deletingNoteId) {
        return;
    }


    notes =
        notes.filter(
            note =>
                note.id !==
                deletingNoteId
        );


    saveNotes();

    closeDeleteModal();

    renderNotes();


    showToast(
        "Note deleted."
    );

}


/* =========================================================
   ERRORS
========================================================= */

function clearErrors() {

    if (titleError) {

        titleError.textContent =
            "";

    }


    if (contentError) {

        contentError.textContent =
            "";

    }

}


/* =========================================================
   TOAST
========================================================= */

function showToast(
    message
) {

    if (
        !toast ||
        !toastMessage
    ) {

        return;

    }


    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            2200
        );

}


/* =========================================================
   KEYBOARD
========================================================= */

function handleKeyboard(
    event
) {


    /* ESC */

    if (
        event.key ===
        "Escape"
    ) {


        if (
            noteModal &&
            !noteModal.hidden
        ) {

            closeNoteModal();

            return;

        }


        if (
            deleteModal &&
            !deleteModal.hidden
        ) {

            closeDeleteModal();

            return;

        }


        if (
            sidebar &&
            sidebar.classList.contains(
                "open"
            )
        ) {

            closeSidebar();

            return;

        }


        if (
            searchContainer &&
            searchContainer.classList.contains(
                "open"
            )
        ) {

            clearSearch();

            closeSearch();

            return;

        }

    }


    /* "/" SEARCH */

    if (
        event.key === "/" &&
        !isTypingField(
            event.target
        )
    ) {

        event.preventDefault();


        if (
            searchContainer &&
            !searchContainer.classList.contains(
                "open"
            )
        ) {

            toggleSearch();

        }

    }

}


/* =========================================================
   INPUT CHECK
========================================================= */

function isTypingField(
    element
) {

    if (!element) {
        return false;
    }


    return (

        element.tagName ===
            "INPUT" ||

        element.tagName ===
            "TEXTAREA" ||

        element.tagName ===
            "SELECT"

    );

}


/* =========================================================
   DATE
========================================================= */

function formatDate(
    dateString
) {

    const date =
        new Date(
            dateString
        );


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return "Recently";

    }


    return date.toLocaleDateString(
        undefined,
        {

            month:
                "short",

            day:
                "numeric",

            year:
                "numeric"

        }
    );

}


/* =========================================================
   ID
========================================================= */

function generateId() {

    return (

        Date.now()
            .toString(36) +

        "-" +

        Math.random()
            .toString(36)
            .slice(2, 10)

    );

}