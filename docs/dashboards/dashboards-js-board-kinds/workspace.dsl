// dashboards-js-board-kinds — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at .dashboards feat/issue-6-js-elements 0752932 (2026-12-22), Board kinds inside dashboards-js 0.1.0-SNAPSHOT (private, unreleased). Code is authoritative on any conflict.
workspace ".dashboards" "One repository for dashboards, apart from any one way of drawing them; Board kinds is part of its JavaScript package, dashboards-js." {

    !identifiers hierarchical

    model {
        caller = person "JavaScript caller" "Code that adds a kind of board, or finds the kind that reads a data document, through the package's one entry point."
        repo = softwareSystem ".dashboards" "One repository for dashboards, apart from any one way of drawing them." {
            elements = container "Elements" "Builds a board's elements as frozen plain values and checks a document of them against the contract." "dashboards-js · src/elements/ · JavaScript" "Public"
            kinds = container "Board kinds" "The registry a kind of board is added to, the three board kind ids, and the outcome a kind's code returns." "dashboards-js · src/kinds/ · JavaScript" "Public" {
                // ---- public surface ----
                registry = component "Registry" "emptyBoardKinds and addBoardKind: a new frozen registry with one kind more; a TypeError for a wrong kind." "function and value" "Public"
                lookups = component "Lookups" "boardKindById and boardKindOfDocument: the kind with an id, or the one that reads a document's schema, or undefined." "2 functions" "Public"
                shipped = component "Shipped kinds" "boardKinds: the registry the package ships. It holds no kind yet." "value" "Public"
                outcome = component "Outcome" "success and failure: what a kind's code returns, as a frozen value in one of two forms." "2 functions" "Public"
                types = component "Types" "4 JSDoc types: BoardKindId, BoardKind, BoardKinds and Outcome." "JSDoc types" "Public"
                // ---- internals ----
                ids = component "Board kind ids" "plan-board, work-board and org-work-board: the package's copy of the contract's list." "list" "Internal"
            }
            contract = container "The contract" "The form of the documents, as data: board-elements/1 and board-index/1 name the kinds of board." "JSON Schema 2020-12 · data only" "Public"
            // ---- planned, not built: the code of the kinds of board ----
            boards = container "Board definitions" "The code of each kind of board the package will ship." "planned · dashboards-js" "Planned"
        }
        caller -> repo.kinds.registry "Adds a kind with"
        caller -> repo.kinds.lookups "Finds a kind with"
        caller -> repo.kinds.shipped "Reads the shipped kinds from"
        caller -> repo.kinds.outcome "Returns from a kind's code with"
        caller -> repo.kinds.types "Types its kind with"
        repo.kinds.shipped -> repo.kinds.registry "Is, today, the empty one of"
        repo.kinds.registry -> repo.kinds.ids "Checks a kind's id against"
        repo.kinds.registry -> repo.elements "Words its TypeErrors with"
        repo.kinds.outcome -> repo.elements "Checks a problem's place and words its TypeErrors with"
        repo.kinds.types -> repo.elements "Takes the tree's and a problem's types from"
        repo.elements -> repo.kinds.ids "Checks a document's kind against"
        repo.kinds.ids -> repo.contract "Copies the list of; a gating test holds it equal"
        // ---- planned: every relationship below has a planned end ----
        repo.kinds.shipped -> repo.boards "Will hold the kinds of"
        repo.boards -> repo.kinds.outcome "Will return"
    }

    views {
        systemContext repo "Context" ".dashboards and the code that adds or finds a kind of board." {
            include *
            autoLayout lr
        }
        container repo "Containers" "Board kinds, Elements and the contract whose ids it copies, built; the code of the shipped kinds, dashed." {
            include *
            autoLayout lr
        }
        component repo.kinds "Components" "Board kinds as built; the code of the shipped kinds is drawn dashed." {
            include *
            autoLayout tb
        }
        dynamic repo.kinds "AddAndFind" "A kind added, then found for a document, as built." {
            caller -> repo.kinds.registry "addBoardKind(registry, kind)"
            repo.kinds.registry -> repo.kinds.ids "is the id one of the three?"
            repo.kinds.registry -> caller "a new registry, or a TypeError"
            caller -> repo.kinds.lookups "boardKindOfDocument(registry, document)"
            repo.kinds.lookups -> caller "the kind, or undefined"
            caller -> repo.kinds.outcome "success(tree), or failure(problems), in the kind's code"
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
