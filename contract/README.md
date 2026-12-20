# The contract

`contract/` states the form of the documents the modules exchange or are held to. It is data only: both toolchains
read it as files, and it has no build module and no version line of its own.

Nothing is here yet. The contract's own work
([#5](https://github.com/SpartanLaboratories/.dashboards/issues/5)) adds its content, in this layout:

| Folder | What it will hold |
|---|---|
| `schema/` | the JSON Schemas, among them `board-elements/1` and `board-index/1` |
| `tokens/` | the token sets and the palette |
| `fixtures/` | fixture boards' data and the documents every module is tested against |

A document names its schema, and a schema's major is its version.

The repository's design gives the contract in full:
[the layout](../docs/plans/1-contract-and-dashboards-js/architecture.md#5-the-repositorys-layout) and
[what the contract owns](../docs/plans/1-contract-and-dashboards-js/architecture.md#61-the-contract-contract).
