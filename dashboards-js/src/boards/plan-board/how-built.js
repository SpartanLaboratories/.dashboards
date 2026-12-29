// The sub-Tab How it was built of an issue's board: each Row against the implementation stages that built it, a Cell
// for each stage that touches it and for no other, and under them the lines the change touched, folder by folder; the
// inspector's entries of a stage and of a Row at a stage; and a Row's stages in its entry. A stage is known by its id,
// and one with none by its place among the stages. Every function here is pure.
import { select } from "../../elements/actions.js";
import { Cell, Group, Label, Row, Tab, Tag, Text } from "../../elements/elements.js";
import { AS_BUILT, marksOf, pillOf } from "../looks.js";
import { captionOf, factGroup, headed, keyPart, kept, lineOf, titleWords } from "../parts.js";
import { systemOf, systemTone } from "../systems.js";
import { counted } from "../words.js";
import { disclosed, headedProse, referenceFact, rowName } from "./entry-parts.js";
import { foldersPart } from "./folders.js";
import { legendsOf } from "./legends.js";
import { cellKey, rowKey, stageKey } from "./references.js";
import { stateMeaning } from "./row-parts.js";
import { momentFact } from "./run-parts.js";
import { eachOnce, groupsOf, isLeftForLater, rowState } from "./standing.js";
import { STAGE_ENDS, stageLook } from "./states.js";
import { STEP_ORDER } from "./steps.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { Look } from "../looks.js" */
/** @import * as Model from "./types.js" */

//region The stages
/**
 * A stage as it is drawn: n, its place among the stages, from 1; name, what names it on the board, its id, else its
 * number; subject, the key it is chosen by; look, how it stands; and atWork, whether it is the stage at work.
 * @typedef {{
 *   readonly stage: Model.Stage;
 *   readonly n: number;
 *   readonly name: string;
 *   readonly subject: string;
 *   readonly look: Look;
 *   readonly atWork: boolean;
 * }} Staged
 */

/**
 * Whether a board's run is over: it has landed or was stopped.
 * @param {Model.Board} board
 * @returns {boolean}
 */
function isOver({ standing }) {
  return standing.landed || standing.stopped;
}

/**
 * The stages of a board's run, in their order. A stage looks as its state says, and, where the run has landed or was
 * stopped and the stage is at work or to come, as one not finished when the run ended.
 * @param {Model.Board} board
 * @returns {readonly Staged[]}
 */
function stagesOf(board) {
  const over = isOver(board);
  return board.model.run.stages.map((stage, index) => {
    const n = index + 1;
    const isDone = stage.state === "done";
    return Object.freeze({
      stage,
      n,
      name: stage.id ?? String(n),
      subject: stageKey(stage.id, n),
      look: over && !isDone ? STAGE_ENDS.stopped : stageLook(stage, false),
      atWork: !over && stage.state === "current",
    });
  });
}

/**
 * The key of a stage below that of a list: one with no id by its place, which no id's key is.
 * @param {string} key  the list's
 * @param {Staged} staged
 * @returns {string}
 */
function stageAt(key, { n, stage }) {
  return stage.id === undefined ? `${key}/stage-at/${n}` : `${key}/stage/${stage.id}`;
}

/**
 * The stages that touch a Row: those whose rows hold its id.
 * @param {Model.Row} row
 * @param {readonly Staged[]} stages
 * @returns {readonly Staged[]}
 */
function touching(row, stages) {
  return stages.filter(({ stage }) => stage.rows.includes(row.id));
}

/**
 * What a stage is called where it stands by itself: its name, else Stage and what names it.
 * @param {Staged} staged
 * @returns {string}
 */
function stageWords({ name, stage }) {
  return titleWords(stage.name) ?? `Stage ${name}`;
}

/**
 * The Tag of a stage's kind.
 * @param {string} key
 * @param {Model.Stage} stage
 * @returns {Types.TagElement | undefined}  undefined for a kind that is neither check nor work
 */
function kindTag(key, { kind }) {
  return kind === "check" || kind === "work" ? Tag({ key, text: kind }) : undefined;
}

/**
 * The marks of a stage's Cells: those of the stage at work, still while the run waits.
 * @param {Staged} staged
 * @param {Model.Board} board
 * @returns {{ readonly marks?: readonly Types.Mark[] }}  the field, left out for any other stage
 */
function marksAt({ atWork }, { standing }) {
  return atWork ? { marks: marksOf(standing.held ? "held" : "active") } : {};
}

/**
 * A stage's name, which chooses it.
 * @param {string} key
 * @param {Staged} staged
 * @returns {Types.TextElement}
 */
function stageName(key, staged) {
  const { subject } = staged;
  return Text({ key, subject, action: select({ keys: [subject] }), text: stageWords(staged) });
}

/**
 * The line of a Row's state and its name, which chooses it.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}
 */
function rowLine(key, row, board) {
  return lineOf(key, [
    pillOf(`${key}/state`, AS_BUILT[rowState(row, board.standing)]),
    rowName(`${key}/name`, row, board),
  ]);
}
//endregion

//region Where no stage is recorded
/**
 * Whether a Row is to be built: it is no unit, its verdict does not leave it for later, and it is neither dropped nor
 * deferred.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {boolean}
 */
function isToBuild(row, { standing }) {
  const state = rowState(row, standing);
  return row.unit === undefined && !isLeftForLater(row, standing) && state !== "dropped" && state !== "deferred";
}

/**
 * Whether a board's branch is cut: the board names a branch, the step its run stands at is the implementation or
 * stands after it, or its history holds a visit to the implementation.
 * @param {Model.Board} board
 * @returns {boolean}
 */
function isBranchCut({ model, standing }) {
  const built = STEP_ORDER.indexOf("implementation");
  const isAt = standing.step !== undefined && STEP_ORDER.indexOf(standing.step) >= built;
  const isVisited = model.run.history.some(([step, visits]) => step === "implementation" && visits.length > 0);
  return model.branch !== undefined || isAt || isVisited;
}

/**
 * What is said where no stage is recorded, by whether the branch is cut and whether the run is over.
 * @param {Model.Board} board
 * @returns {string}
 */
function noStageWords(board) {
  const isCut = isBranchCut(board);
  if (!isOver(board)) {
    return isCut
      ? "No implementation stage is recorded yet: the run's stages reach the board with its stage reports, and each " +
          "Row is then drawn against them here."
      : "The stages arrive with the plan's stage table when the branch is cut; each Row is then drawn against them " +
          "here.";
  }
  if (!isCut && board.standing.stopped) {
    return "The run ended before its branch was cut, so no stage was recorded to draw the Rows against.";
  }
  return (
    "No implementation stage is recorded on this board, so there is nothing to draw the Rows against: its run " +
    "recorded none (a board from before stages were recorded, or a plan with no stages)."
  );
}
//endregion

//region The sub-Tab
/** The Legends the Rows by stage ask for. */
const LEGENDS = Object.freeze(["systems", "stages", "states", "marks", "matrix"]);

/**
 * The head of the Rows by stage: a Cell for each stage, which chooses it, with its name, its kind and how it stands.
 * @param {readonly Staged[]} stages
 * @param {Model.Board} board
 * @returns {Types.RowElement}
 */
function headRow(stages, board) {
  return Row({
    key: "how-built/head",
    text: "Row",
    children: stages.map((staged) => {
      const key = stageAt("how-built/head", staged);
      const { look, name, stage, subject } = staged;
      return Cell({
        key,
        ...marksAt(staged, board),
        subject,
        action: select({ keys: [subject] }),
        text: name,
        children: kept([
          captionOf(`${key}/name`, titleWords(stage.name)),
          lineOf(`${key}/line`, [kindTag(`${key}/line/kind`, stage), pillOf(`${key}/line/state`, look)]),
        ]),
      });
    }),
  });
}

/**
 * A Row against the stages: a Cell for each stage that touches it, and for no other, which chooses the Row at that
 * stage with the Row and the stage; and last how the Row was built, with how many stages touch it, or why none does:
 * that stands for a Row to be built and for one left for later; beside the state of any other Row no stage touches,
 * a dropped or deferred one, nothing stands.
 * @param {Model.Row} row
 * @param {readonly Staged[]} stages
 * @param {Model.Board} board
 * @returns {Types.RowElement}
 */
function stagedRow(row, stages, board) {
  const { model, place, standing } = board;
  const key = `how-built/row/${row.id}`;
  const subject = rowKey(row, place);
  const own = touching(row, stages);
  const end = `${key}/end`;
  const none = isToBuild(row, board)
    ? Tag({ key: `${end}/none`, text: "no stage" })
    : isLeftForLater(row, standing)
      ? Tag({ key: `${end}/left`, text: "left for later" })
      : undefined;
  return Row({
    key,
    tone: systemTone(systemOf(model, row.system)),
    subject,
    action: select({ keys: [subject] }),
    text: titleWords(row.name) ?? row.id,
    children: [
      ...own.map((staged) => {
        const at = stageAt(key, staged);
        const { look } = staged;
        const chosen = cellKey(row, staged.stage.id, staged.n);
        return Cell({
          key: at,
          tone: look.tone,
          ...(look.planned === true ? { state: /** @type {const} */ ("planned") } : {}),
          ...marksAt(staged, board),
          subject: chosen,
          action: select({ keys: [chosen, subject, staged.subject] }),
          text: staged.name,
          children: [pillOf(`${at}/state`, look)],
        });
      }),
      Cell({
        key: end,
        text: "As built",
        children: kept([
          pillOf(`${end}/state`, AS_BUILT[rowState(row, standing)]),
          own.length > 0 ? captionOf(`${end}/count`, counted(own.length, "stage")) : none,
        ]),
      }),
    ],
  });
}

/**
 * The line of what the Rows by stage come to: how many stages against how many Rows, how many Rows two stages or more
 * built, and how many Rows to be built no stage names.
 * @param {readonly Staged[]} stages
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}
 */
function factsLine(stages, board) {
  const { rows } = board.model;
  const key = "how-built/facts";
  const several = rows.filter((row) => touching(row, stages).length > 1).length;
  const unnamed = rows.filter((row) => isToBuild(row, board) && touching(row, stages).length === 0).length;
  return lineOf(key, [
    Text({ key: `${key}/size`, text: `${counted(stages.length, "stage")} × ${counted(rows.length, "Row")}` }),
    Text({ key: `${key}/several`, text: `${counted(several, "Row")} built across two stages or more` }),
    Text({
      key: `${key}/none`,
      text:
        unnamed === 0
          ? "every Row to be built is named by a stage"
          : `${counted(unnamed, "Row")} to be built that no stage names`,
    }),
  ]);
}

/**
 * The sub-Tab How it was built.
 * @param {Model.Board} board  an issue's
 * @returns {Types.TabElement}
 */
export function howItWasBuilt(board) {
  const { model } = board;
  const stages = stagesOf(board);
  const drawn =
    stages.length === 0
      ? [Text({ key: "how-built/none", text: noStageWords(board) })]
      : kept([
          factsLine(stages, board),
          Group({
            key: "how-built/rows",
            children: [
              headRow(stages, board),
              ...groupsOf(model).flatMap(([name, held]) => [
                ...(name === undefined
                  ? []
                  : [
                      Text({
                        key: `how-built/group/${keyPart(name)}`,
                        text: `${name} · ${counted(held.length, "Row")}`,
                        role: "heading",
                      }),
                    ]),
                ...held.map((row) => stagedRow(row, stages, board)),
              ]),
            ],
          }),
        ]);
  return Tab({
    key: "tab/as-built/how-built",
    text: "How it was built",
    children: [
      Text({ key: "how-built/lede", text: "Each Row against the implementation stages that build it." }),
      ...drawn,
      ...legendsOf("how-built/legend", drawn, LEGENDS, {
        board,
        waitsOn: [],
        holds: [],
        systems: stages.length === 0 ? [] : model.rows.map(({ system }) => system),
        display: "how-built",
      }),
      foldersPart("how-built/lines", board),
    ],
  });
}
//endregion

//region The inspector's entries
/**
 * The heading of the Rows a stage names, by whether it is done, at work or to come.
 * @param {Model.Stage} stage
 * @param {number} count  the Rows it names
 * @returns {string}
 */
function touchedWords({ state }, count) {
  const words = state === "done" ? "Touched" : state === "current" ? "Touches" : "Will touch";
  return `${words} ${counted(count, "Row")}`;
}

/**
 * The inspector's entries of the stages, in their order: what a stage is, what it establishes and what it reported at
 * its end, when it started and finished, where the plan has it, and the Rows it names.
 * @param {Model.Board} board
 * @returns {readonly Types.InspectorEntry[]}  none on a tracking issue's board
 */
export function stageEntries(board) {
  const { model } = board;
  if (model.tracking) {
    return [];
  }
  return stagesOf(board).map((staged) => {
    const { look, name, stage, subject } = staged;
    const key = `about/stage/${subject.slice("stage:".length)}`;
    const isDone = stage.state === "done";
    const ids = eachOnce(stage.rows, (id) => id);
    const rows = `${key}/rows`;
    return Object.freeze({
      subject,
      text: stageWords(staged),
      children: Object.freeze(
        kept([
          lineOf(`${key}/line`, [
            Label({ key: `${key}/line/name`, text: `Stage ${name}` }),
            kindTag(`${key}/line/kind`, stage),
            pillOf(`${key}/line/state`, look),
          ]),
          headedProse(`${key}/brief`, "What it establishes", stage.brief, board),
          isDone ? headedProse(`${key}/report`, "At its end", stage.report, board) : undefined,
          momentFact(`${key}/started`, "started", stage.started),
          isDone && stage.late
            ? factGroup(`${key}/finished`, "finished", [
                Text({ key: `${key}/finished/words`, text: "time not recorded" }),
              ])
            : momentFact(`${key}/finished`, "finished", stage.finished),
          referenceFact(`${key}/ref`, "in the plan", stage.ref, board),
          headed(
            rows,
            touchedWords(stage, ids.length),
            ids.length === 0
              ? [Text({ key: `${rows}/none`, text: "No Row named." })]
              : ids.map((id) => {
                  const at = `${rows}/row/${keyPart(id)}`;
                  const row = model.rows.find((one) => one.id === id);
                  return row === undefined
                    ? lineOf(at, [Text({ key: `${at}/name`, text: id })])
                    : rowLine(at, row, board);
                }),
          ),
        ]),
      ),
    });
  });
}

/**
 * What a stage did at a Row, by how the stage stands.
 * @param {Staged} staged
 * @param {Model.Board} board
 * @returns {string}
 */
function cellWords({ look, name, stage }, { standing }) {
  if (look === STAGE_ENDS.stopped) {
    return `Stage ${name} was to work on this Row; it was not finished when the run ended.`;
  }
  if (stage.state === "done") {
    const isChecked = stage.kind === "check" && (stage.result === "passed" || stage.result === "failed");
    return isChecked
      ? `Stage ${name}, a check, covered this Row and ${stage.result}.`
      : `Stage ${name} worked on this Row and is finished.`;
  }
  if (stage.state === "current") {
    return standing.held
      ? `Stage ${name} was working on this Row when the run stopped to wait on you.`
      : `Stage ${name} is working on this Row now.`;
  }
  return `Stage ${name} will work on this Row.`;
}

/**
 * The inspector's entries of the Cells of the Rows by stage, Row by Row: how the stage stands, what it did at the Row,
 * the stage and the Row.
 * @param {Model.Board} board
 * @returns {readonly Types.InspectorEntry[]}  none on a tracking issue's board
 */
export function cellEntries(board) {
  const { model } = board;
  if (model.tracking) {
    return [];
  }
  const stages = stagesOf(board);
  return model.rows.flatMap((row) =>
    touching(row, stages).map((staged) => {
      const subject = cellKey(row, staged.stage.id, staged.n);
      const key = `about/cell/${subject.slice("cell:".length)}`;
      return Object.freeze({
        subject,
        text: `${titleWords(row.name) ?? row.id} · stage ${staged.name}`,
        children: Object.freeze(
          kept([
            pillOf(`${key}/state`, staged.look),
            Text({ key: `${key}/words`, text: cellWords(staged, board) }),
            lineOf(`${key}/stage`, [stageName(`${key}/stage/name`, staged)]),
            rowLine(`${key}/row`, row, board),
          ]),
        ),
      });
    }),
  );
}
//endregion

//region A Row's stages
/**
 * A Row's stages, in its entry on an issue's board: a line for each stage that touches it, which chooses the stage;
 * with none, why none does.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.DisclosureElement | undefined}  undefined on a tracking issue's board
 */
export function stagesPart(key, row, board) {
  const { model, standing } = board;
  if (model.tracking) {
    return undefined;
  }
  const stages = stagesOf(board);
  const own = touching(row, stages);
  /** @returns {string} */
  const noneWords = () => {
    if (stages.length === 0) {
      return noStageWords(board);
    }
    if (isToBuild(row, board)) {
      return "No stage names this Row: it is to be built, and the stage list does not say where.";
    }
    return isLeftForLater(row, standing)
      ? "Left for later: its verdict leaves it as is."
      : `Not built here: ${stateMeaning(rowState(row, standing), [row], standing)}.`;
  };
  return disclosed(
    key,
    `Its stages · ${own.length}`,
    own.length === 0
      ? [Text({ key: `${key}/none`, text: noneWords() })]
      : own.map((staged) => {
          const at = stageAt(key, staged);
          return lineOf(at, [pillOf(`${at}/state`, staged.look), stageName(`${at}/name`, staged)]);
        }),
  );
}
//endregion
