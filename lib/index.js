import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "天文学术语";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "list_astronomy",
    description: "列出 天文学术语 知识条目。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: [{"id":"galaxy","name":"星系","en":"Galaxy"},{"id":"nebula","name":"星云","en":"Nebula"},{"id":"supernova","name":"超新星","en":"Supernova"},{"id":"black-hole","name":"黑洞","en":"Black hole"},{"id":"exoplanet","name":"系外行星","en":"Exoplanet"},{"id":"pulsar","name":"脉冲星","en":"Pulsar"},{"id":"quasar","name":"类星体","en":"Quasar"},{"id":"comet","name":"彗星","en":"Comet"},{"id":"asteroid","name":"小行星","en":"Asteroid"},{"id":"cosmic-microwave","name":"宇宙微波背景","en":"CMB"}] }))(args),
  }));
  ctx.tools.register(defineTool({
    name: "get_astronomy",
    description: "按 id 或名称查询 天文学术语 条目详情。",
    parameters: {"id":{"type":"string","required":true,"description":"条目 id 或名称"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const all = [
    { id: "galaxy", name: "星系", en: "Galaxy", desc: "恒星/气体/暗物质的集合。" },
    { id: "nebula", name: "星云", en: "Nebula", desc: "星际气体与尘埃云。" },
    { id: "supernova", name: "超新星", en: "Supernova", desc: "恒星剧烈爆发现象。" },
    { id: "black-hole", name: "黑洞", en: "Black hole", desc: "引力强到连光都无法逃逸。" },
    { id: "exoplanet", name: "系外行星", en: "Exoplanet", desc: "太阳系外的行星。" },
    { id: "pulsar", name: "脉冲星", en: "Pulsar", desc: "发射周期信号的中子星。" },
    { id: "quasar", name: "类星体", en: "Quasar", desc: "遥远星系中心的活跃核。" },
    { id: "comet", name: "彗星", en: "Comet", desc: "绕太阳运行的冰质天体。" },
    { id: "asteroid", name: "小行星", en: "Asteroid", desc: "绕太阳运行的岩石天体。" },
    { id: "cosmic-microwave", name: "宇宙微波背景", en: "CMB", desc: "宇宙大爆炸的余晖。" }
  ]; const it = all.find((x) => x.id === a.id || x.name === a.id); if (!it) return { output: null }; return { output: it }; })(args),
  }));
}

export { apply, inject, name };
