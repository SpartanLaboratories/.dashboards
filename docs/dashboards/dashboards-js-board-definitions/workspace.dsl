// dashboards-js-board-definitions — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at .dashboards feat/issue-10-js-plan-board-core 8dff0e3 (2026-12-27), Board definitions inside dashboards-js 0.1.0-SNAPSHOT (private, unreleased). Code is authoritative on any conflict.
workspace ".dashboards" "One repository for dashboards, apart from any one way of drawing them; Board definitions is part of its JavaScript package, dashboards-js." {

    !identifiers hierarchical

    model {
        caller = person "JavaScript caller" "Code that makes a board's data into its tree, with the kind it finds in the shipped registry."
        repo = softwareSystem ".dashboards" "One repository for dashboards, apart from any one way of drawing them." {
            boards = container "Board definitions" "Turns one kind of board's data into the tree of elements a renderer draws, one definition for each kind: the repository work board, the org work board and the issue board, with the issue board's remaining Tabs planned." "dashboards-js · src/boards/ · JavaScript" "Internal" {
                kind = component "Work board" "workBoard: the kind work-board, the one schema it reads, work-board/1, and makeTree, from the parsed data to a tree or every problem of the data; its own header, its Tabs Runs and Run record, and its Context of three Cards." "frozen value · 5 modules" "Internal"
                orgboard = component "Org work board" "orgWorkBoard: the kind org-work-board, the two schemas it reads alike, org-work-board/1 and /2, and makeTree; its repositories' places, its own header, its Tabs Repositories and Run record, the landings by week, and its Context of four Cards." "frozen value · 7 modules" "Internal"
                orgread = component "Org reading" "readOrgBoard: the organization's data held to its form, each repository's own data read at its place; the model's types." "2 modules" "Internal"
                planboard = component "Issue board" "planBoard: the kind plan-board, for one issue, a tracking issue or a roadmap, the one schema it reads, plan-board/1, and makeTree; its header, its Tabs Design and Timeline, and its inspector's entries." "frozen value · 6 modules" "Internal"
                // ---- the issue board's own ----
                planread = component "Issue board reading" "readPlanBoard: every field of an issue's data that is read held to its form, a unit's run among them, and a frozen model or the problems; the model's types." "3 modules" "Internal"
                planstanding = component "Standing and times" "Where the board, its run, each Row and each unit stand, by tables of states and the order of the steps; the run's visits with their times, and its finished steps." "5 modules" "Internal"
                planrefs = component "Issue board references" "What a commit, a file, an issue and a system's name open, and the keys a Row, an option and a section are chosen by." "module" "Internal"
                planrun = component "WIP Panel and parts" "Where a run is now and what it waits for, a Tab for each of its steps, the parts of a run and of a Row, a tracking issue's units as a StepBar, and the Legends of what was drawn." "8 modules" "Internal"
                // ---- shared by the two boards of runs ----
                read = component "Reading" "readWorkBoard and its reader: every field of a repository's data held to its form, and a frozen model or the problems; the model's types." "2 modules" "Internal"
                reckoning = component "Reckoning" "The tree of issues, a run's visits and times, and the states and reviews a Row shows." "3 modules" "Internal"
                runs = component "Runs and flow" "The tree of one repository's runs with a Row for each issue and its Legends, and the cumulative flow." "3 modules" "Internal"
                clock = component "Runs on one clock" "The runs of one repository or of several on one clock, in three windows." "module" "Internal"
                waits = component "Tab Blocking" "What waits on each open issue, ranked, and round each one as an Orbit and a list." "module" "Internal"
                inspector = component "Inspector" "One entry for each issue and each day a reader can select." "module" "Internal"
                surround = component "Tiles and Context lines" "The six Tiles, and the lines of the Context's Cards." "2 modules" "Internal"
                // ---- shared by every kind of board ----
                reading = component "Checked readers" "The readers a definition checks its data with; each gathers a fault with its place and none throws. The first document is read, held to the schemas its kind names." "module" "Internal"
                parts = component "Shared parts" "Days, moments and weeks, words, the names of steps and reviews, issue and board links, a sentence taken apart, and the groups of elements definitions make alike." "6 modules" "Internal"
                looks = component "Looks of the states" "A state's Pill, mark and Legend entry, a review's verdict, what an issue waits on and holds up, a system's colour, a tracking issue's progress, a run's visits as parts of a bar, and a Tile's frame." "8 modules" "Internal"
                // ---- planned, not built ----
                plantabs = component "Remaining Tabs" "The other Tabs of an issue's board, beside Design and Timeline." "planned" "Internal,Planned"
            }
            kinds = container "Board kinds" "The registry a kind of board is added to, and the outcome a kind's code returns; the registry the package ships holds the three kinds." "dashboards-js · src/kinds/ · JavaScript" "Public"
            elements = container "Elements" "Builds a board's elements as frozen plain values and checks a document of them against the contract." "dashboards-js · src/elements/ · JavaScript" "Public"
            contract = container "The contract" "The form of the documents, as data, with twenty-one fixture boards and the tree expected of each." "JSON Schema 2020-12 · data only" "Public"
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
        repo.boards.kind -> repo.boards.runs "Draws the flow and the tree of runs with"
        repo.boards.kind -> repo.boards.clock "Draws the clock of its Tab Run record with"
        repo.boards.kind -> repo.boards.waits "Makes the Tab, where there is one, with"
        repo.boards.kind -> repo.boards.inspector "Makes the entries with"
        repo.boards.kind -> repo.boards.surround "Makes its Tiles and its Cards' lines with"
        repo.boards.kind -> repo.boards.looks "Draws states, reviews and the Legend of the systems with"
        repo.boards.kind -> repo.boards.parts "Makes lines and Legends with"
        repo.boards.kind -> repo.elements "Puts the tree together with"
        repo.boards.orgboard -> repo.kinds "Returns success of"
        repo.boards.orgboard -> repo.boards.reading "Takes the first document with"
        repo.boards.orgboard -> repo.boards.orgread "Reads the data with"
        repo.boards.orgboard -> repo.boards.reckoning "Takes an issue's state from"
        repo.boards.orgboard -> repo.boards.runs "Draws each repository's flow and tree of runs with"
        repo.boards.orgboard -> repo.boards.clock "Draws every repository's runs on one clock with"
        repo.boards.orgboard -> repo.boards.waits "Makes the Tab, where there is one, with"
        repo.boards.orgboard -> repo.boards.inspector "Makes the entries of issues and days with"
        repo.boards.orgboard -> repo.boards.surround "Makes its Tiles and its Cards' lines with"
        repo.boards.orgboard -> repo.boards.looks "Draws the Legends of the systems with"
        repo.boards.orgboard -> repo.boards.parts "Counts weeks and makes lines and Legends with"
        repo.boards.orgboard -> repo.elements "Puts the tree together with"
        repo.boards.planboard -> repo.kinds "Returns success or failure of"
        repo.boards.planboard -> repo.boards.reading "Takes the first document with"
        repo.boards.planboard -> repo.boards.planread "Reads the data with"
        repo.boards.planboard -> repo.boards.planstanding "Works out where the issue, its Rows and its units stand with"
        repo.boards.planboard -> repo.boards.planrefs "Takes what a name or an address opens from"
        repo.boards.planboard -> repo.boards.planrun "Makes the WIP Panel, and the parts of its Rows, with"
        repo.boards.planboard -> repo.boards.looks "Draws states, progress and the Legend of the systems with"
        repo.boards.planboard -> repo.boards.parts "Makes Cells, lines and times with"
        repo.boards.planboard -> repo.elements "Puts the tree together with"
        repo.boards.planread -> repo.boards.reading "Reads every field with"
        repo.boards.planread -> repo.boards.parts "Reads issues and steps with"
        repo.boards.planread -> repo.elements "Checks a place in the data with"
        repo.boards.planstanding -> repo.boards.looks "Reads a review's verdict, and makes its tables of states, with"
        repo.boards.planstanding -> repo.boards.parts "Words times and names steps with"
        repo.boards.planrefs -> repo.boards.parts "Makes links and takes a sentence apart with"
        repo.boards.planrefs -> repo.elements "Builds elements with"
        repo.boards.planrun -> repo.boards.planstanding "Takes the states, the visits and the finished steps from"
        repo.boards.planrun -> repo.boards.planrefs "Takes what a name or an address opens from"
        repo.boards.planrun -> repo.boards.looks "Draws states, reviews and dependencies with"
        repo.boards.planrun -> repo.boards.parts "Makes Cells, lines and Legends with"
        repo.boards.planrun -> repo.elements "Builds elements with"
        repo.boards.looks -> repo.boards.reading "Reads a name in a table with"
        repo.boards.looks -> repo.boards.parts "Words and links with"
        repo.boards.looks -> repo.elements "Builds elements with"
        repo.boards.orgread -> repo.boards.reading "Reads every field with"
        repo.boards.orgread -> repo.boards.read "Reads each repository's own data with"
        repo.boards.orgread -> repo.boards.reckoning "Makes each repository's tree of issues with"
        repo.boards.read -> repo.boards.reading "Reads every field with"
        repo.boards.read -> repo.boards.parts "Reads days and moments, steps and repositories with"
        repo.boards.read -> repo.boards.looks "Knows the as-built states a board shows from"
        repo.boards.reading -> repo.kinds "Returns success or failure of"
        repo.boards.reading -> repo.elements "Orders and words the problems with"
        repo.boards.reading -> repo.boards.parts "Reads days and moments with"
        repo.boards.parts -> repo.boards.reading "Orders the findings of a review with"
        repo.boards.parts -> repo.elements "Builds elements with"
        repo.boards.reckoning -> repo.boards.reading "Orders the states of a run's Rows with"
        repo.boards.reckoning -> repo.boards.looks "Reads reviews, dependencies and as-built states with"
        repo.boards.reckoning -> repo.boards.parts "Words and identifies with"
        repo.boards.reckoning -> repo.elements "Builds a run's bars with"
        repo.boards.runs -> repo.boards.reckoning "Takes the tree of issues and the states from"
        repo.boards.runs -> repo.boards.looks "Draws states, reviews, dependencies and progress with"
        repo.boards.runs -> repo.boards.parts "Makes Cells, lines and Legends with"
        repo.boards.runs -> repo.elements "Builds elements with"
        repo.boards.clock -> repo.boards.reckoning "Takes a run's visits and times from"
        repo.boards.clock -> repo.boards.runs "Names an issue as its Row does with"
        repo.boards.clock -> repo.boards.looks "Draws a run's visits with"
        repo.boards.clock -> repo.boards.parts "Makes Cells, lines and Legends with"
        repo.boards.clock -> repo.elements "Builds elements with"
        repo.boards.waits -> repo.boards.reckoning "Takes an issue's state from"
        repo.boards.waits -> repo.boards.reading "Orders two issues with"
        repo.boards.waits -> repo.boards.looks "Draws dependencies with"
        repo.boards.waits -> repo.boards.parts "Makes Cells, lines and Legends with"
        repo.boards.waits -> repo.elements "Builds elements with"
        repo.boards.inspector -> repo.boards.runs "Takes a day's issues and an issue's state from"
        repo.boards.inspector -> repo.boards.clock "Takes when an issue landed from"
        repo.boards.inspector -> repo.boards.waits "Takes what waits on an issue from"
        repo.boards.inspector -> repo.boards.reckoning "Takes a run's visits, times and reviews from"
        repo.boards.inspector -> repo.boards.looks "Draws states, reviews and visits with"
        repo.boards.inspector -> repo.boards.parts "Makes lines with"
        repo.boards.inspector -> repo.elements "Builds elements with"
        repo.boards.surround -> repo.boards.reckoning "Takes an issue's state from"
        repo.boards.surround -> repo.boards.runs "Names an issue and its system as its Row does with"
        repo.boards.surround -> repo.boards.looks "Draws a Tile, a dependency and a system with"
        repo.boards.surround -> repo.boards.parts "Makes lines and Legends with"
        repo.boards.surround -> repo.elements "Builds elements with"
        repo.boards.kind -> repo.contract "Is held by tests to the tree expected of each of its three fixture boards; reads no file of it"
        repo.boards.orgboard -> repo.contract "Is held by tests to the tree expected of each of its two fixture boards; reads no file of it"
        repo.boards.planboard -> repo.contract "Is held by tests to the tree expected of each of its sixteen fixture boards; reads no file of it"
        // ---- planned: every relationship below has a planned end ----
        repo.boards.planboard -> repo.boards.plantabs "Will draw its other Tabs with"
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
        component repo.boards "Components" "The definitions of the three kinds of board, what the two boards of runs share and what every definition shares, as built; the issue board's remaining Tabs are drawn dashed." {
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
