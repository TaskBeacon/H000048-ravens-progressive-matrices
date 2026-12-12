import { createHash } from "node:crypto";
import { expect, it } from "vitest";
import { parsePsyflowConfig, TaskSettings } from "psyflow-web";
import yaml from "../config/config.yaml?raw";
import { buildMatrixScene, getTrialSpec, summarizeTrials } from "../src/utils";

const settings = TaskSettings.from_dict(parsePsyflowConfig(yaml, import.meta.url).task_config);

it("matches all native keys and all 60 option features", () => {
  expect(settings.block_seed).toEqual([15613]);
  const rows = settings.conditions.map((label, index) => {
    const trialSpec = getTrialSpec(settings, String(label));
    const scene = buildMatrixScene({settings, trialId:index+1, blockIdx:0, trialSpec, showNumbers:true});
    expect(scene.practice).toBe(index<3);
    expect(scene.options.filter(o=>o.is_correct)).toHaveLength(1);
    const choices = scene.options.map(item => {
      const f = item.feature as Record<string, string|number>;
      return [f.shape,f.count,f.rotation,f.layout].join("/");
    });
    return [label, scene.correct_key, choices.join(",")].join(":");
  });
  expect(createHash("sha256").update(rows.join("|")).digest("hex")).toBe(
    "85f510cf761e35c8035f7caf840d343ac234a03a0f38e6771e03b8d04095e3e8");
});

it("excludes practice and transitions but counts scored omissions", () => {
  expect(summarizeTrials([
    {}, {practice:true,response_correct:true,response_rt:0.01},
    {practice:false,response_correct:true,response_rt:25.5},
    {practice:false,response_correct:false,response_rt:null,timed_out:true}
  ])).toEqual({total_trials:2,accuracy:"50.0%",mean_rt_ms:"25500 ms",timeout_count:1});
});

it("keeps the mean missing when no correct RT exists", () => {
  expect(summarizeTrials([{practice:false, timed_out:true}]).mean_rt_ms).toBe("—");
});
