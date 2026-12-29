// dashboards-js-board-definitions — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at .dashboards feat/issue-11-js-plan-board-tabs b2b1fc4 (2026-12-29), Board definitions inside dashboards-js 0.1.0-SNAPSHOT (private, unreleased). Code is authoritative on any conflict.
workspace ".dashboards" "One repository for dashboards, apart from any one way of drawing them; Board definitions is part of its JavaScript package, dashboards-js." {

    !identifiers hierarchical

    model {
        caller = person "JavaScript caller" "Code that makes a board's data into its tree, with the kind it finds in the shipped registry."
        repo = softwareSystem ".dashboards" "One repository for dashboards, apart from any one way of drawing them." {
            boards = container "Board definitions" "Turns one kind of board's data into the tree of elements a renderer draws, one definition for each kind: the repository work board, the org work board and the issue board." "dashboards-js · src/boards/ · JavaScript" "Internal" {
                kind = component "Work board" "workBoard: the kind work-board, the one schema it reads, work-board/1, and makeTree, from the parsed data to a tree or every problem of the data; its own header, its Tabs Runs and Run record, and its Context of three Cards." "frozen value · 5 modules" "Internal"
                orgboard = component "Org work board" "orgWorkBoard: the kind org-work-board, the two schemas it reads alike, org-work-board/1 and /2, and makeTree; its repositories' places, its own header, its Tabs Repositories and Run record, the landings by week, and its Context of four Cards." "frozen value · 7 modules" "Internal"
                orgread = component "Org reading" "readOrgBoard: the organization's data held to its form, each repository's own data read at its place; the model's types." "2 modules" "Internal"
                planboard = component "Issue board" "planBoard: the kind plan-board, for one issue, a tracking issue or a roadmap, the one schema it reads, plan-board/1, and makeTree; its header, its Tabs Design and Timeline, the order of its other Tabs, and its inspector's entries." "frozen value · 6 modules" "Internal"
                // ---- the issue board's own ----
                planread = component "Issue board reading" "readPlanBoard: every field of an issue's data that is read held to its form, its consequences, its test classes, the lines by folder and a unit's run among them, and a frozen model or the problems; the model's types." "6 modules" "Internal"
                planstanding = component "Standing and times" "Where the board, its run, each Row and each unit stand, by tables of states and the order of the steps; the run's visits with their times, and its finished steps." "5 modules" "Internal"
                planrefs = component "Issue board references" "What a commit, a file, an issue and a system's name open, and the keys everything on the board is chosen by." "module" "Internal"
                planrun = component "WIP Panel and parts" "Where a run is now and what it waits for, a Tab for each of its steps, the parts of a run and of a Row, a tracking issue's units as a StepBar, and the Legends of what was drawn." "8 modules" "Internal"
                planderived = component "What is derived" "What the consequences come to, the test classes with their sets, results and Rows, and the lines a change touched by folder: each derived once for the displays that read it." "3 modules" "Internal"
                planbuilt = component "Tab As built" "The Tab As built and its sub-Tabs: Final state, Who feels it, Consequences with the ABI dumps, and How it was built with the lines by folder; and the inspector's entries of what they choose." "7 modules" "Internal"
                plantabs = component "Other Tabs and Context" "The Tabs Decisions and Tests, a tracking issue's Tabs Landing Order and Run record, and the Context at the board's foot; and the inspector's entries of what they choose." "5 modules" "Internal"
                planentries = component "Row's entry" "The inspector's entry of a Row, its four columns and then what each display has of the Row, and the parts every entry is made of." "2 modules" "Internal"
                // ---- shared by the two boards of runs ----
                read = component "Reading" "readWorkBoard and its reader: every field of a repository's data held to its form, and a frozen model or the problems; the model's types." "2 modules" "Internal"
                reckoning = component "Reckoning" "The tree of issues, the states and reviews a Row shows, and the small records a Row hands to what every board shares." "3 modules" "Internal"
                runs = component "Runs" "The tree of one repository's runs with a Row for each issue and its Legends." "2 modules" "Internal"
                waits = component "Tab Blocking" "What waits on each open issue, ranked, and round each one as an Orbit and a list." "module" "Internal"
                inspector = component "Inspector" "One entry for each issue and each day a reader can select." "module" "Internal"
                surround = component "Tiles and Context lines" "The six Tiles, and the lines of the Context's Cards." "2 modules" "Internal"
                // ---- shared by every kind of board ----
                reading = component "Checked readers" "The readers a definition checks its data with; each gathers a fault with its place and none throws. The first document is read, held to the schemas its kind names." "module" "Internal"
                parts = component "Shared parts" "Days, moments and weeks, words, the names of steps and reviews, issue and board links, a sentence taken apart, and the groups of elements definitions make alike." "6 modules" "Internal"
                looks = component "Looks of the states" "A state's Pill, mark and Legend entry, a review's verdict, what an issue waits on and holds up, a system's colour, a tracking issue's progress, a run's visits as parts of a bar, and a Tile's frame." "8 modules" "Internal"
                sharedruns = component "Runs, days and waits" "The record of a run, read and reckoned; the landed runs side by side, the runs on one clock, the flow of work day by day, what waits on what as an Orbit and a list, and what the inspector says of a run and of a day." "7 modules" "Internal"
            }
            kinds = container "Board kinds" "The registry a kind of board is added to, and the outcome a kind's code returns; the registry the package ships holds the three kinds." "dashboards-js · src/kinds/ · JavaScript" "Public"
            elements = container "Elements" "Builds a board's elements as frozen plain values and checks a document of them against the contract." "dashboards-js · src/elements/ · JavaScript" "Public"
            contract = container "The contract" "The form of the documents, as data, with twenty-three fixture boards and the tree expected of each." "JSON Schema 2020-12 · data only" "Public"
        }
        caller -> repo.kinds "Finds the kind that reads its data with"
        caller -> repo.boards.kind "Makes a tree with, as a kind the registry gave it"
        caller -> repo.boards.orgboard "Makes a tree with, as a kind the registry gave it"
        caller -> repo.boards.planboard "Makes a tree with, as a kind the registry gave it"
        repo.kinds -> repo.boards.kind "Holds, in the registry the package ships"
        repo.kinds -> repo.boards.orgboard "Holds, in the registry the package ships"
        repo.kinds -> repo.boards.planboard "Holds, in the registry the package ships"
        repo.boards.kind -> repo.kinds "Returns success or failure of"
        repo.boards.kind -> repo.boards.reading "Takes the first document with"
        repo.boards.kind -> repo.boards.read "Reads the data with"
        repo.boards.kind -> repo.boards.reckoning "Makes the tree of issues with"
        repo.boards.kind -> repo.boards.runs "Draws the tree of runs with"
        repo.boards.kind -> repo.boards.waits "Makes the Tab, where there is one, with"
        repo.boards.kind -> repo.boards.inspector "Makes the entries with"
        repo.boards.kind -> repo.boards.surround "Makes its Tiles and its Cards' lines with"
        repo.boards.kind -> repo.boards.looks "Draws states, reviews and the Legend of the systems with"
        repo.boards.kind -> repo.boards.parts "Makes lines and Legends with"
        repo.boards.kind -> repo.elements "Puts the tree together with"
        repo.boards.kind -> repo.boards.sharedruns "Draws its flow, its clock and its landed runs with"
        repo.boards.orgboard -> repo.kinds "Returns success of"
        repo.boards.orgboard -> repo.boards.reading "Takes the first document with"
        repo.boards.orgboard -> repo.boards.orgread "Reads the data with"
        repo.boards.orgboard -> repo.boards.reckoning "Takes an issue's state from"
        repo.boards.orgboard -> repo.boards.runs "Draws each repository's tree of runs with"
        repo.boards.orgboard -> repo.boards.waits "Makes the Tab, where there is one, with"
        repo.boards.orgboard -> repo.boards.inspector "Makes the entries of issues and days with"
        repo.boards.orgboard -> repo.boards.surround "Makes its Tiles and its Cards' lines with"
        repo.boards.orgboard -> repo.boards.looks "Draws the Legends of the systems with"
        repo.boards.orgboard -> repo.boards.parts "Counts weeks and makes lines and Legends with"
        repo.boards.orgboard -> repo.elements "Puts the tree together with"
        repo.boards.orgboard -> repo.boards.sharedruns "Draws each repository's flow and every run on one clock with"
        repo.boards.planboard -> repo.kinds "Returns success or failure of"
        repo.boards.planboard -> repo.boards.reading "Takes the first document with"
        repo.boards.planboard -> repo.boards.planread "Reads the data with"
        repo.boards.planboard -> repo.boards.planstanding "Works out where the issue, its Rows and its units stand with"
        repo.boards.planboard -> repo.boards.planrefs "Takes what a name or an address opens from"
        repo.boards.planboard -> repo.boards.planrun "Makes the WIP Panel, and the parts of its Rows, with"
        repo.boards.planboard -> repo.boards.looks "Draws states, progress and the Legend of the systems with"
        repo.boards.planboard -> repo.boards.parts "Makes Cells, lines and times with"
        repo.boards.planboard -> repo.elements "Puts the tree together with"
        repo.boards.planboard -> repo.boards.planderived "Derives the consequences, the test classes and the lines by folder with"
        repo.boards.planboard -> repo.boards.planbuilt "Makes the Tab As built, and the entries of its subjects, with"
        repo.boards.planboard -> repo.boards.plantabs "Makes its other Tabs, its Context and the entries of their subjects with"
        repo.boards.planboard -> repo.boards.planentries "Makes the entry of each Row with"
        repo.boards.planread -> repo.boards.reading "Reads every field with"
        repo.boards.planread -> repo.boards.parts "Reads issues and steps with"
        repo.boards.planread -> repo.elements "Checks a place in the data with"
        repo.boards.planread -> repo.boards.sharedruns "Reads a unit's run record with"
        repo.boards.planstanding -> repo.boards.looks "Reads a review's verdict, and makes its tables of states, with"
        repo.boards.planstanding -> repo.boards.parts "Words times and names steps with"
        repo.boards.planrefs -> repo.boards.parts "Makes links and takes a sentence apart with"
        repo.boards.planrefs -> repo.elements "Builds elements with"
        repo.boards.planrun -> repo.boards.planstanding "Takes the states, the visits and the finished steps from"
        repo.boards.planrun -> repo.boards.planrefs "Takes what a name or an address opens from"
        repo.boards.planrun -> repo.boards.looks "Draws states, reviews and dependencies with"
        repo.boards.planrun -> repo.boards.parts "Makes Cells, lines and Legends with"
        repo.boards.planrun -> repo.elements "Builds elements with"
        repo.boards.planrun -> repo.boards.planderived "Takes the test sets a Legend names from"
        repo.boards.sharedruns -> repo.boards.reading "Reads every field of a run with"
        repo.boards.sharedruns -> repo.boards.looks "Draws a run's visits, its Rows as built and its reviews with"
        repo.boards.sharedruns -> repo.boards.parts "Words days, spans and names, and makes Cells and Legends, with"
        repo.boards.sharedruns -> repo.elements "Builds elements with"
        repo.boards.planentries -> repo.boards.planbuilt "Takes a Row's stages, its files and a unit's consequences from"
        repo.boards.planentries -> repo.boards.plantabs "Takes a Row's test classes, and a unit's waits and run, from"
        repo.boards.planentries -> repo.boards.planstanding "Takes a Row's state and verdict from"
        repo.boards.planentries -> repo.boards.planrefs "Takes what a name opens and what it is chosen by from"
        repo.boards.planentries -> repo.boards.planrun "Draws a Row's columns, its statements and its changes with"
        repo.boards.planentries -> repo.boards.looks "Words what a unit waits on and blocks with"
        repo.boards.planentries -> repo.boards.parts "Makes lines, facts and Legends with"
        repo.boards.planentries -> repo.elements "Builds elements with"
        repo.boards.plantabs -> repo.boards.sharedruns "Draws the units' runs, their days and what waits on a unit with"
        repo.boards.plantabs -> repo.boards.planderived "Takes the test classes, their sets and results from"
        repo.boards.plantabs -> repo.boards.planstanding "Takes the states of options, Rows and units from"
        repo.boards.plantabs -> repo.boards.planrefs "Takes what a name opens and what it is chosen by from"
        repo.boards.plantabs -> repo.boards.planrun "Draws an option, a run's state and the Legends with"
        repo.boards.plantabs -> repo.boards.planboard "Words an empty board as the Tab Design does, and reads a review as the Tile does, with"
        repo.boards.plantabs -> repo.boards.planentries "Makes the parts of its entries with"
        repo.boards.plantabs -> repo.boards.looks "Draws states and a system's colour with"
        repo.boards.plantabs -> repo.boards.parts "Makes Cells, lines and links with"
        repo.boards.plantabs -> repo.elements "Builds elements with"
        repo.boards.planbuilt -> repo.boards.planderived "Draws the consequences and the lines by folder that are derived by"
        repo.boards.planbuilt -> repo.boards.planstanding "Takes the states of Rows, runs, effects and tiers from"
        repo.boards.planbuilt -> repo.boards.planrefs "Takes what a name opens and what it is chosen by from"
        repo.boards.planbuilt -> repo.boards.planrun "Draws a Row's state, its changes and the Legends with"
        repo.boards.planbuilt -> repo.boards.planboard "Marks a Row's Cell, and words an empty board, as the Tab Design does with"
        repo.boards.planbuilt -> repo.boards.planentries "Makes the parts of its entries with"
        repo.boards.planbuilt -> repo.boards.looks "Draws Pills, marks and a system's colour with"
        repo.boards.planbuilt -> repo.boards.parts "Makes Cells, lines and keys with"
        repo.boards.planbuilt -> repo.elements "Builds elements with"
        repo.boards.planderived -> repo.boards.planstanding "Takes a Row's state and the results of a test from"
        repo.boards.planderived -> repo.boards.looks "Knows a name of the data, and a system's colour, by"
        repo.boards.planderived -> repo.boards.parts "Makes names and keys with"
        repo.boards.planderived -> repo.boards.reading "Orders folders with"
        repo.boards.looks -> repo.boards.reading "Reads a name in a table with"
        repo.boards.looks -> repo.boards.parts "Words and links with"
        repo.boards.looks -> repo.elements "Builds elements with"
        repo.boards.orgread -> repo.boards.reading "Reads every field with"
        repo.boards.orgread -> repo.boards.read "Reads each repository's own data with"
        repo.boards.orgread -> repo.boards.reckoning "Makes each repository's tree of issues with"
        repo.boards.read -> repo.boards.reading "Reads every field with"
        repo.boards.read -> repo.boards.sharedruns "Reads a run's record and a Row's reviews with"
        repo.boards.reading -> repo.kinds "Returns success or failure of"
        repo.boards.reading -> repo.elements "Orders and words the problems with"
        repo.boards.reading -> repo.boards.parts "Reads days and moments with"
        repo.boards.parts -> repo.boards.reading "Orders the findings of a review with"
        repo.boards.parts -> repo.elements "Builds elements with"
        repo.boards.reckoning -> repo.boards.reading "Orders the states of a run's Rows with"
        repo.boards.reckoning -> repo.boards.looks "Reads reviews, and makes its tables of states, with"
        repo.boards.reckoning -> repo.boards.parts "Words and identifies with"
        repo.boards.runs -> repo.boards.reckoning "Takes the tree of issues and the states from"
        repo.boards.runs -> repo.boards.looks "Draws states, reviews, dependencies and progress with"
        repo.boards.runs -> repo.boards.parts "Makes Cells, lines and Legends with"
        repo.boards.runs -> repo.elements "Builds elements with"
        repo.boards.waits -> repo.boards.reckoning "Takes an issue's state from"
        repo.boards.waits -> repo.boards.looks "Draws dependencies with"
        repo.boards.waits -> repo.boards.parts "Makes Cells, lines and Legends with"
        repo.boards.waits -> repo.elements "Builds elements with"
        repo.boards.waits -> repo.boards.sharedruns "Draws what waits on an issue, as an Orbit and a list, with"
        repo.boards.inspector -> repo.boards.runs "Draws an issue's state as its Row does with"
        repo.boards.inspector -> repo.boards.waits "Takes how many wait on an issue, and in what words, from"
        repo.boards.inspector -> repo.boards.reckoning "Takes an issue's state, and the small record of its run, from"
        repo.boards.inspector -> repo.boards.looks "Draws states, reviews and visits with"
        repo.boards.inspector -> repo.boards.parts "Makes lines with"
        repo.boards.inspector -> repo.elements "Builds elements with"
        repo.boards.inspector -> repo.boards.sharedruns "Takes what it says of a run, of a day and of what waits on an issue from"
        repo.boards.surround -> repo.boards.reckoning "Takes an issue's state from"
        repo.boards.surround -> repo.boards.runs "Names an issue and its system as its Row does with"
        repo.boards.surround -> repo.boards.looks "Draws a Tile, a dependency and a system with"
        repo.boards.surround -> repo.boards.parts "Makes lines and Legends with"
        repo.boards.surround -> repo.elements "Builds elements with"
        repo.boards.kind -> repo.contract "Is held by tests to the tree expected of each of its three fixture boards; reads no file of it"
        repo.boards.orgboard -> repo.contract "Is held by tests to the tree expected of each of its two fixture boards; reads no file of it"
        repo.boards.planboard -> repo.contract "Is held by tests to the tree expected of each of its eighteen fixture boards; reads no file of it"
    }

    views {
        systemContext repo "Context" ".dashboards and the code that makes a board's data into its tree." {
            include *
            autoLayout lr
        }
        container repo "Containers" "Board definitions, the registry that holds its kinds, the elements it builds and the contract its trees are held to." {
            include *
            autoLayout lr
        }
        component repo.boards "Components" "The definitions of the three kinds of board, what the two boards of runs share and what every definition shares, as built." {
            include *
            autoLayout tb
        }
        dynamic repo.boards "MakeTree" "A repository work board's data made into its tree, as built." {
            caller -> repo.kinds "boardKindOfDocument(boardKinds, data)"
            repo.kinds -> caller "the kind work-board"
            caller -> repo.boards.kind "makeTree([data])"
            repo.boards.kind -> repo.boards.read "readWorkBoard(data)"
            repo.boards.read -> repo.boards.kind "a model, or the problems"
            repo.boards.kind -> repo.boards.reckoning "the tree of issues"
            repo.boards.kind -> repo.boards.runs "the Tab Runs, then the other displays"
            repo.boards.kind -> repo.elements "boardElements, the whole tree"
            repo.boards.kind -> caller "success(tree), or failure(problems)"
            autoLayout lr
        }
        styles {
            element "Person"          { shape person  background #08427b color #ffffff }
            element "Software System" { background #1168bd color #ffffff }
            element "External"        { background #999999 color #ffffff }
            element "Container"       { background #438dd5 color #ffffff }
            element "Component"       { background #85bbf0 color #000000 }
            element "Internal"        { background #c6dcf5 color #000000 }
            element "Standalone"      { background #eeeeee color #000000 border dotted }
            element "Planned"         { background #ffffff color #666666 border dashed opacity 60 }
        }
    }
}
