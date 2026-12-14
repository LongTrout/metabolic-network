"use strict";

const groups = {
  core: { name:"TCA cycle", color:"#819ac5" },
  carb: { name:"Carbohydrate", color:"#79b6b0" },
  lipid: { name:"Lipid", color:"#dca17e" },
  amino: { name:"Amino acid", color:"#d8b367" },
  nuc: { name:"Nucleotide", color:"#c493b2" },
  energy: { name:"Energy", color:"#a69acb" }
};
const matrix = "Mitochondrial matrix", cytosol = "Cytosol", membrane = "Inner mitochondrial membrane";
const nodes = {
  oaa: {name:"Oxaloacetate", group:"core", position:[-2.30,1.07,.24], location:matrix, anchor:true},
  citrate: {name:"Citrate", group:"core", position:[-.54,1.94,-.16], location:matrix, anchor:true},
  iso: {name:"Isocitrate", group:"core", position:[1.10,1.36,-.45], location:matrix},
  akg: {name:"α-Ketoglutarate", group:"core", position:[1.97,.01,-.37], location:matrix, anchor:true},
  scoa: {name:"Succinyl-CoA", group:"core", position:[1.46,-1.38,-.12], location:matrix},
  succ: {name:"Succinate", group:"core", position:[-.15,-1.98,.22], location:matrix, anchor:true},
  fum: {name:"Fumarate", group:"core", position:[-1.85,-1.43,.40], location:matrix},
  mal: {name:"L-Malate", group:"core", position:[-2.76,-.18,.29], location:matrix},
  pyr: {name:"Pyruvate", group:"carb", position:[-5.28,1.70,-1.06], location:matrix, anchor:true},
  acoa: {name:"Acetyl-CoA", group:"carb", position:[-3.94,2.80,-1.05], location:matrix},
  citC: {name:"Citrate", label:"Citrate (cytosol)", group:"lipid", position:[1.62,3.03,-1.16], location:cytosol},
  acoaC: {name:"Acetyl-CoA", label:"Acetyl-CoA (cytosol)", group:"lipid", position:[4.45,2.22,-1.07], location:cytosol, anchor:true},
  asp: {name:"L-Aspartate", group:"amino", position:[-4.16,.27,1.24], location:matrix, anchor:true},
  aspC: {name:"L-Aspartate", label:"Aspartate (cytosol)", group:"amino", position:[-4.40,-1.27,1.44], location:cytosol},
  cAsp: {name:"N-Carbamoyl-L-aspartate", label:"Carbamoyl-aspartate", group:"nuc", position:[-4.85,-2.76,1.48], location:cytosol, anchor:true},
  qh2: {name:"Ubiquinol", group:"energy", position:[.10,-3.17,.78], location:membrane, anchor:true}
};
const reactions = [
  {from:"oaa",to:"citrate", input:"acoa",group:"core", name:"Citrate synthase", code:"CS", eq:"Oxaloacetate + acetyl-CoA + H₂O → citrate + CoA-SH + H⁺", where:matrix, cofactor:"None", ref:"70975"},
  {from:"citrate",to:"iso",group:"core",name:"Aconitase",code:"ACO2",eq:"Citrate ⇌ isocitrate",where:matrix,cofactor:"[4Fe–4S] cluster",rev:true,ref:"70971"},
  {from:"iso",to:"akg",group:"core",name:"NAD-dependent isocitrate dehydrogenase",code:"IDH3",eq:"Isocitrate + NAD⁺ → α-ketoglutarate + CO₂ + NADH + H⁺",where:matrix,cofactor:"NAD⁺ and divalent metal ion",ref:"70967"},
  {from:"akg",to:"scoa",group:"core",name:"α-Ketoglutarate dehydrogenase complex",code:"OGDH",eq:"α-Ketoglutarate + CoA-SH + NAD⁺ → succinyl-CoA + CO₂ + NADH + H⁺",where:matrix,cofactor:"TPP, lipoamide, FAD, NAD⁺ and CoA",ref:"9853506"},
  {from:"scoa",to:"succ",group:"core",name:"Succinate–CoA ligase (GDP-forming)",code:"SUCLG1/2",eq:"Succinyl-CoA + GDP + Pᵢ ⇌ succinate + CoA-SH + GTP",where:matrix,cofactor:"Mg²⁺",rev:true,ref:"71775"},
  {from:"succ",to:"fum",output:"qh2",bend:.25,group:"core",name:"Succinate dehydrogenase",code:"Complex II",eq:"Succinate + ubiquinone → fumarate + ubiquinol",where:membrane,cofactor:"Bound FAD and iron–sulfur clusters",ref:"70994"},
  {from:"fum",to:"mal",group:"core",name:"Fumarase",code:"FH",eq:"Fumarate + H₂O ⇌ L-malate",where:matrix,cofactor:"None",rev:true,ref:"70982"},
  {from:"mal",to:"oaa",group:"core",name:"Malate dehydrogenase",code:"MDH2",eq:"L-Malate + NAD⁺ ⇌ oxaloacetate + NADH + H⁺",where:matrix,cofactor:"NAD⁺",rev:true,ref:"70979"},
  {from:"pyr",to:"acoa",group:"carb",name:"Pyruvate dehydrogenase complex",code:"PDH",eq:"Pyruvate + CoA-SH + NAD⁺ → acetyl-CoA + CO₂ + NADH",where:matrix,cofactor:"TPP, lipoamide, FAD, NAD⁺ and CoA",ref:"9861559"},
  {from:"citrate",to:"citC",group:"lipid",name:"Citrate–malate exchange",code:"SLC25A1",eq:"Citrate (matrix) + malate (cytosol) ⇌ citrate (cytosol) + malate (matrix)",where:membrane,transport:true,rev:true,ref:"75849"},
  {from:"citC",to:"acoaC",group:"lipid",name:"ATP-citrate lyase",code:"ACLY",eq:"Citrate + ATP + CoA-SH → acetyl-CoA + oxaloacetate + ADP + Pᵢ",where:cytosol,cofactor:"Mg²⁺",ref:"75848"},
  {from:"oaa",to:"asp",group:"amino",name:"Mitochondrial aspartate aminotransferase",code:"GOT2",pathway:"Transamination / malate–aspartate shuttle",eq:"Oxaloacetate + L-glutamate ⇌ L-aspartate + α-ketoglutarate",where:matrix,cofactor:"Pyridoxal phosphate",rev:true,ref:"70613"},
  {from:"asp",to:"aspC",group:"amino",name:"Aspartate–glutamate exchange",code:"Citrin · SLC25A13",pathway:"Nitrogen transport / malate–aspartate shuttle",eq:"Aspartate (matrix) + glutamate (cytosol) + H⁺ (cytosol) → aspartate (cytosol) + glutamate (matrix) + H⁺ (matrix)",where:membrane,transport:true,ref:"372448"},
  {from:"aspC",to:"cAsp",group:"nuc",name:"Aspartate carbamoyltransferase",code:"CAD",pathway:"De novo pyrimidine synthesis",eq:"L-Aspartate + carbamoyl phosphate → N-carbamoyl-L-aspartate + Pᵢ + H⁺",where:cytosol,cofactor:"None for this CAD activity",ref:"73573"}
];

// Drawings use line-angle bonds and condensed labels for peripheral groups.
const carboxylate = "COO⁻";
function molecule(name, atoms, bonds, note = "") {
  return {name,atoms,bonds,note};
}
function quinone(reduced) {
  return molecule(reduced ? "Ubiquinol (QH₂)" : "Ubiquinone (Q)", {
    a:[106,34], b:[135,51], c:[135,84], d:[106,101], e:[77,84], f:[77,51],
    top:[106,8,reduced ? "OH" : "O"], bottom:[106,127,reduced ? "OH" : "O"],
    methoxy1:[176,29,"OCH₃"], methoxy2:[177,108,"OCH₃"], methyl:[35,108,"H₃C"], tail:[38,29,"R"]
  }, [
    ["a","b",reduced ? 2 : 1],["b","c",reduced ? 1 : 2],["c","d",reduced ? 2 : 1],
    ["d","e"],["e","f",2],["f","a"],["a","top",reduced ? 1 : 2],["d","bottom",reduced ? 1 : 2],
    ["b","methoxy1"],["c","methoxy2"],["e","methyl"],["f","tail"]
  ], "R denotes the polyisoprenoid tail. The diagram shows the redox-active head group.");
}
const molecules = {
  oaa:molecule("Oxaloacetate", {a:[29,84,carboxylate],b:[76,62],c:[123,86],d:[175,62,carboxylate],o:[76,23,"O"]}, [["a","b"],["b","c"],["c","d"],["b","o",2]]),
  citrate:molecule("Citrate", {a:[29,84,carboxylate],b:[65,62],c:[107,84],d:[150,62],e:[190,84,carboxylate],f:[107,119,carboxylate],o:[107,43,"OH"]}, [["a","b"],["b","c"],["c","d"],["d","e"],["c","f"],["c","o"]]),
  iso:molecule("D-threo-Isocitrate", {a:[29,84,carboxylate],b:[65,62],c:[107,84],d:[150,62],e:[190,84,carboxylate],f:[107,119,carboxylate],o:[65,23,"OH"]}, [["a","b"],["b","c"],["c","d"],["d","e"],["c","f","hash"],["b","o","hash"]], "D-threo stereochemistry (2R,3S)."),
  akg:molecule("α-Ketoglutarate", {a:[25,84,carboxylate],b:[67,62],c:[107,84],d:[147,62],e:[193,84,carboxylate],o:[67,23,"O"]}, [["a","b"],["b","c"],["c","d"],["d","e"],["b","o",2]]),
  scoa:molecule("Succinyl-CoA", {a:[29,84,"CoA–S"],b:[78,62],c:[122,84],d:[164,62],e:[202,84,carboxylate],o:[78,23,"O"]}, [["a","b"],["b","c"],["c","d"],["d","e"],["b","o",2]], "CoA abbreviates coenzyme A. The reactive thioester is drawn in full."),
  succ:molecule("Succinate", {a:[31,88,carboxylate],b:[75,62],c:[124,84],d:[181,58,carboxylate]}, [["a","b"],["b","c"],["c","d"]]),
  fum:molecule("Fumarate", {a:[31,33,carboxylate],b:[78,64],c:[138,64],d:[185,95,carboxylate]}, [["a","b"],["b","c",2],["c","d"]], "The two carboxylates lie on opposite sides of the alkene (E)."),
  mal:molecule("L-Malate", {a:[29,84,carboxylate],b:[76,62],c:[123,86],d:[175,62,carboxylate],o:[76,23,"OH"]}, [["a","b"],["b","c"],["c","d"],["b","o","wedge"]], "The solid wedge shows the (2S) stereocenter."),
  pyr:molecule("Pyruvate", {a:[37,83,carboxylate],b:[100,58],c:[162,83,"CH₃"],o:[100,18,"O"]}, [["a","b"],["b","c"],["b","o",2]]),
  acoa:molecule("Acetyl-CoA", {a:[42,83,"H₃C"],b:[105,58],c:[171,83,"S–CoA"],o:[105,18,"O"]}, [["a","b"],["b","c"],["b","o",2]], "CoA abbreviates coenzyme A. The reactive thioester is drawn in full."),
  asp:molecule("L-Aspartate", {a:[29,84,carboxylate],b:[76,62],c:[123,86],d:[175,62,carboxylate],n:[76,23,"NH₃⁺"]}, [["a","b"],["b","c"],["c","d"],["b","n","wedge"]], "The solid wedge shows the (2S) stereocenter."),
  cAsp:molecule("N-Carbamoyl-L-aspartate", {a:[29,100,carboxylate],b:[76,82],c:[123,103],d:[175,80,carboxylate],n:[76,46,"NH"],c1:[130,29],o:[130,0,"O"],n2:[181,45,"NH₂"]}, [["a","b"],["b","c"],["c","d"],["b","n","wedge"],["n","c1"],["c1","o",2],["c1","n2"]]),
  glu:molecule("L-Glutamate", {a:[25,84,carboxylate],b:[67,62],c:[107,84],d:[147,62],e:[193,84,carboxylate],n:[67,23,"NH₃⁺"]}, [["a","b"],["b","c"],["c","d"],["d","e"],["b","n","wedge"]]),
  carbp:molecule("Carbamoyl phosphate", {n:[36,80,"H₂N"],c:[98,57],o:[98,18,"O"],p:[166,80,"OPO₃²⁻"]}, [["n","c"],["c","o",2],["c","p"]]),
  co2:molecule("Carbon dioxide", {a:[54,65,"O"],b:[112,65,"C"],c:[170,65,"O"]}, [["a","b",2],["b","c",2]]),
  coash:molecule("Coenzyme A", {a:[67,65,"CoA"],b:[149,65,"SH"]}, [["a","b"]]),
  q:quinone(false), qh2:quinone(true),
  acon:molecule("cis-Aconitate", {a:[28,105,carboxylate],b:[67,70],c:[123,70],d:[152,40],e:[197,53,carboxylate],f:[163,106,carboxylate]}, [["a","b"],["b","c",2],["c","d"],["d","e"],["c","f"]], "The directly attached carboxylates are on the same side of the C=C bond (Z)."),
  citryl:molecule("Citryl-CoA", {a:[29,84,carboxylate],b:[65,62],c:[107,84],d:[147,62],e:[179,84],f:[107,119,carboxylate],o:[107,43,"OH"],ox:[179,119,"O"],s:[207,52,"SCoA"]}, [["a","b"],["b","c"],["c","d"],["d","e"],["c","f"],["c","o"],["e","ox",2],["e","s"]]),
  attack:molecule("Acetyl-CoA enolate and oxaloacetate", {
    a:[28,78,"CoA–S"],b:[77,91],c:[77,120,"O"],d:[112,69,"CH₂⁻"],e:[177,68],f:[177,33,"O"],g:[174,105,carboxylate],h:[217,88],i:[217,130,carboxylate]
  }, [["a","b"],["b","c",2],["b","d"],["e","f",2],["e","g"],["e","h"],["h","i"]])
};
const moleculeForNode = {citC:"citrate", acoaC:"acoa", aspC:"asp"};
function nodeMolecule(id) {
  return nodes[id]?.molecule || moleculeForNode[id] || id;
}

// A mark names an atom/group or a bond joining two atoms in the drawing.
const chemistry = {
  "oaa:citrate":{
    left:[["oaa","b o b-o"],["acoa","a b-c c"]],
    right:[["citrate","c o c-o c-d e"],["coash","b"]],
    change:"The acetyl carbon forms a C–C bond with the oxaloacetate carbonyl carbon. The carbonyl becomes an alcohol. Hydrolysis releases CoA."
  },
  "citrate:iso":{
    left:[["citrate","c o c-o b-c"]], right:[["iso","b o b-o b-c"]],
    change:"Dehydration and rehydration move the hydroxyl group to the neighboring carbon through cis-aconitate."
  },
  "iso:akg":{
    left:[["iso","b o b-o c-f f"]], right:[["akg","b o b-o"],["co2","b"]],
    change:"The secondary alcohol is oxidized to a ketone. The adjacent branch carboxylate leaves as CO₂, and NAD⁺ is reduced."
  },
  "akg:scoa":{
    left:[["akg","a a-b b-o"],["coash","b"]], right:[["scoa","a a-b b-o"],["co2","b"]],
    change:"The carboxylate next to the ketone leaves as CO₂. The remaining acyl group forms a thioester with CoA."
  },
  "scoa:succ":{
    left:[["scoa","a a-b b-o"]], right:[["succ","a a-b"],["coash","b"]],
    change:"The thioester becomes a carboxylate. The reaction couples that transformation to GTP formation."
  },
  "succ:fum":{
    left:[["succ","b-c"],["q","top bottom a-top d-bottom a-b b-c c-d"]],
    right:[["fum","b-c"],["qh2","top bottom a-top d-bottom a-b b-c c-d"]],
    change:"Succinate loses two hydrogen equivalents and gains a trans C=C bond. Through complex II, ubiquinone is reduced to ubiquinol."
  },
  "fum:mal":{
    left:[["fum","b-c"]], right:[["mal","b-c b-o o"]],
    change:"Water adds across the C=C bond. The product has a new hydroxyl group at the (2S) center."
  },
  "mal:oaa":{
    left:[["mal","b o b-o"]], right:[["oaa","b o b-o"]],
    change:"The secondary alcohol is oxidized to a ketone as NAD⁺ is reduced to NADH."
  },
  "pyr:acoa":{
    left:[["pyr","a a-b b-o"],["coash","b"]], right:[["acoa","b-c c b-o"],["co2","b"]],
    change:"Pyruvate loses its carboxylate as CO₂. The remaining two-carbon fragment becomes an acetyl thioester."
  },
  "citrate:citC":{
    left:[["citrate","","Citrate (matrix)"],["mal","","L-Malate (cytosol)"]],
    right:[["citrate","","Citrate (cytosol)"],["mal","","L-Malate (matrix)"]],
    change:"Citrate and malate exchange compartments. Their covalent structures remain the same."
  },
  "citC:acoaC":{
    left:[["citrate","c-d c-o o"],["coash","b"]], right:[["acoa","b-c c"],["oaa","b-o o"]],
    change:"ATP-dependent cleavage of a C–C bond yields a two-carbon acetyl group on CoA and regenerates the oxaloacetate ketone."
  },
  "oaa:asp":{
    left:[["oaa","b-o o"],["glu","b-n n"]], right:[["asp","b-n n"],["akg","b-o o"]],
    change:"PLP transfers the amino group from glutamate to oxaloacetate. The donor becomes α-ketoglutarate."
  },
  "asp:aspC":{
    left:[["asp","","L-Aspartate (matrix)"],["glu","","L-Glutamate (cytosol)"]],
    right:[["asp","","L-Aspartate (cytosol)"],["glu","","L-Glutamate (matrix)"]],
    change:"Citrin exports aspartate while importing glutamate and a proton. The amino acid structures remain the same."
  },
  "aspC:cAsp":{
    left:[["asp","n b-n"],["carbp","c c-p p"]], right:[["cAsp","n n-c1 c1-o n2"]],
    change:"Aspartate’s amino nitrogen forms a bond to the carbamoyl carbon. Phosphate leaves."
  }
};
// Human liver layout. Compartments are explicit even when the surrounding membrane fades.
const er = "Endoplasmic reticulum lumen";
Object.assign(nodes, {
  oaa:{...nodes.oaa,position:[0.3, 0.7, 0]}, citrate:{...nodes.citrate,position:[1.15, 1.42, 0]},
  iso:{...nodes.iso,position:[2.45, 1.2, 0]}, akg:{...nodes.akg,position:[3.36, 0.22, 0]},
  scoa:{...nodes.scoa,position:[3.1, -0.92, 0]}, succ:{...nodes.succ,position:[2.39, -1.63, 0]},
  fum:{...nodes.fum,position:[1.05, -1.63, 0]}, mal:{...nodes.mal,position:[0.08, -0.63, 0]},
  pyr:{...nodes.pyr,label:"Pyruvate (matrix)",position:[-0.62, 0.03, 0]},
  acoa:{...nodes.acoa,position:[-0.04, 1.49, 0]},
  citC:{...nodes.citC,position:[3.1, 3.75, 0]}, acoaC:{...nodes.acoaC,position:[5.23, 3.75, 0]},
  asp:{...nodes.asp,position:[-0.09, -1.73, 0]}, aspC:{...nodes.aspC,position:[-2.63, -2.24, 0]},
  cAsp:{...nodes.cAsp,position:[-3.7, -3.65, 0]}, qh2:{...nodes.qh2,position:[2.55, -2.565, 0]},
  glc:{name:"D-Glucose",group:"carb",position:[-7.35,3.65,-.25],location:cytosol,anchor:true},
  g6p:{name:"Glucose 6-phosphate",label:"Glucose 6-P",group:"carb",position:[-5.45,3.65,-.25],location:cytosol},
  f6p:{name:"Fructose 6-phosphate",label:"Fructose 6-P",group:"carb",position:[-3.55,3.65,-.25],location:cytosol},
  fbp:{name:"Fructose 1,6-bisphosphate",label:"Fructose 1,6-BP",group:"carb",position:[-3.55,2.25,-.25],location:cytosol,anchor:true},
  gap:{name:"D-Glyceraldehyde 3-phosphate",label:"Glyceraldehyde 3-P",group:"carb",position:[-5.45,2.25,-.25],location:cytosol},
  dhap:{name:"Dihydroxyacetone phosphate",label:"DHAP",group:"carb",position:[-7.35,2.85,-.25],location:cytosol},
  bpg:{name:"1,3-Bisphosphoglycerate",label:"1,3-Bisphosphoglycerate",group:"carb",position:[-5.45,.85,-.25],location:cytosol},
  pg3:{name:"3-Phosphoglycerate",group:"carb",position:[-7.35,.85,-.25],location:cytosol},
  pg2:{name:"2-Phosphoglycerate",group:"carb",position:[-7.35,-.55,-.25],location:cytosol},
  pep:{name:"Phosphoenolpyruvate",label:"PEP",group:"carb",position:[-5.45,-.55,-.25],location:cytosol,anchor:true},
  pyrC:{name:"Pyruvate",label:"Pyruvate (cytosol)",group:"carb",position:[-3.55,-.55,-.25],location:cytosol,anchor:true},
  pyrIMS:{name:"Pyruvate",label:"Pyruvate (IMS)",group:"carb",position:[-1.55, -0.26, 0],location:"Mitochondrial intermembrane space"},
  malC:{name:"L-Malate",label:"Malate (cytosol)",group:"carb",position:[-2.45, -1.1, 0],location:cytosol},
  oaaC:{name:"Oxaloacetate",label:"Oxaloacetate (cytosol)",group:"carb",position:[-5.45,-2.02,-.45],location:cytosol},
  g6pER:{name:"Glucose 6-phosphate",label:"Glucose 6-P (ER)",group:"carb",position:[-5.45,5.0,-.25],location:er},
  glcER:{name:"D-Glucose",label:"Glucose (ER)",group:"carb",position:[-7.35,5.0,-.25],location:er}
});
for (const node of Object.values(nodes)) if (node.group==="core") node.anchor=true;
reactions.find(r=>r.code==="Complex II").site=[1.78,-2.565];
reactions.push(
  {from:"glc",to:"g6p",group:"carb",name:"Glucokinase",code:"GCK",pathway:"Glycolysis",eq:"D-Glucose + ATP → glucose 6-phosphate + ADP + H⁺",where:cytosol,cofactor:"Mg²⁺",ref:"70326",note:"The liver isozyme phosphorylates glucose at C6."},
  {from:"g6p",to:"f6p",group:"carb",name:"Phosphoglucose isomerase",code:"GPI",pathway:"Glycolysis / Gluconeogenesis",eq:"Glucose 6-phosphate ⇌ fructose 6-phosphate",where:cytosol,cofactor:"None",rev:true,ref:"70171"},
  {from:"f6p",to:"fbp",group:"carb",name:"Phosphofructokinase-1",code:"PFK-1",pathway:"Glycolysis",eq:"Fructose 6-phosphate + ATP → fructose 1,6-bisphosphate + ADP + H⁺",where:cytosol,cofactor:"Mg²⁺",bend:.24,ref:"70171",note:"Activated by AMP and fructose 2,6-bisphosphate. Inhibited by high ATP and citrate."},
  {from:"fbp",to:"gap",output:"dhap",group:"carb",name:"Fructose-bisphosphate aldolase",code:"ALDOB",pathway:"Glycolysis / Gluconeogenesis",eq:"Fructose 1,6-bisphosphate ⇌ dihydroxyacetone phosphate + D-glyceraldehyde 3-phosphate",where:cytosol,cofactor:"Catalytic lysine forms a Schiff-base intermediate",rev:true,ref:"70171"},
  {from:"dhap",to:"gap",group:"carb",name:"Triose-phosphate isomerase",code:"TPI1",pathway:"Glycolysis / Gluconeogenesis",eq:"Dihydroxyacetone phosphate ⇌ D-glyceraldehyde 3-phosphate",where:cytosol,cofactor:"None",rev:true,ref:"70171"},
  {from:"gap",to:"bpg",group:"carb",name:"Glyceraldehyde-3-phosphate dehydrogenase",code:"GAPDH",pathway:"Glycolysis / Gluconeogenesis",eq:"D-Glyceraldehyde 3-phosphate + Pᵢ + NAD⁺ ⇌ 1,3-bisphosphoglycerate + NADH + H⁺",where:cytosol,cofactor:"NAD⁺; catalytic cysteine",rev:true,ref:"70171",note:"Each three-carbon step occurs twice per glucose in glycolysis."},
  {from:"bpg",to:"pg3",group:"carb",name:"Phosphoglycerate kinase",code:"PGK1",pathway:"Glycolysis / Gluconeogenesis",eq:"1,3-Bisphosphoglycerate + ADP ⇌ 3-phosphoglycerate + ATP",where:cytosol,cofactor:"Mg²⁺",rev:true,ref:"70171"},
  {from:"pg3",to:"pg2",group:"carb",name:"Phosphoglycerate mutase",code:"PGAM1",pathway:"Glycolysis / Gluconeogenesis",eq:"3-Phosphoglycerate ⇌ 2-phosphoglycerate",where:cytosol,cofactor:"Catalytic phosphohistidine; 2,3-bisphosphoglycerate primes the enzyme",rev:true,ref:"70171"},
  {from:"pg2",to:"pep",group:"carb",name:"Enolase",code:"ENO1",pathway:"Glycolysis / Gluconeogenesis",eq:"2-Phosphoglycerate ⇌ phosphoenolpyruvate + H₂O",where:cytosol,cofactor:"Mg²⁺",rev:true,ref:"70171"},
  {from:"pep",to:"pyrC",group:"carb",name:"Liver pyruvate kinase",code:"PKLR",pathway:"Glycolysis",eq:"Phosphoenolpyruvate + ADP + H⁺ → pyruvate + ATP",where:cytosol,cofactor:"Mg²⁺ and K⁺",ref:"70171",note:"Activated by fructose 1,6-bisphosphate. PKA phosphorylation inhibits the liver isozyme."},
  {from:"pyrC",to:"pyrIMS",group:"carb",name:"Pyruvate passage through the outer membrane",code:"VDAC",transport:true,rev:true,eq:"Pyruvate (cytosol) ⇌ pyruvate (intermembrane space)",where:"Outer mitochondrial membrane",ref:"70268"},
  {from:"pyrIMS",to:"pyr",group:"carb",name:"Mitochondrial pyruvate carrier",code:"MPC1/2",transport:true,eq:"Pyruvate (IMS) + H⁺ (IMS) → pyruvate (matrix) + H⁺ (matrix)",where:membrane,ref:"372342"},
  {from:"pyr",to:"oaa",group:"carb",name:"Pyruvate carboxylase",code:"PC",pathway:"Gluconeogenesis",eq:"Pyruvate + HCO₃⁻ + ATP → oxaloacetate + ADP + Pᵢ + H⁺",where:matrix,cofactor:"Biotin and Mg²⁺",bend:-.24,ref:"70263",note:"Acetyl-CoA activates pyruvate carboxylase. This reaction also replenishes TCA-cycle intermediates."},
  {from:"mal",to:"malC",group:"carb",name:"Malate / α-ketoglutarate exchange",code:"SLC25A11",pathway:"Gluconeogenesis",transport:true,rev:true,eq:"Malate (matrix) + α-ketoglutarate (cytosol) ⇌ malate (cytosol) + α-ketoglutarate (matrix)",where:membrane,ref:"198440",note:"In the malate-export route, mitochondrial MDH2 first reduces oxaloacetate to malate. Cytosolic MDH1 then regenerates oxaloacetate and supplies NADH."},
  {from:"malC",to:"oaaC",group:"carb",name:"Cytosolic malate dehydrogenase",code:"MDH1",pathway:"Gluconeogenesis",eq:"L-Malate + NAD⁺ ⇌ oxaloacetate + NADH + H⁺",where:cytosol,cofactor:"NAD⁺",rev:true,ref:"70263"},
  {from:"oaaC",to:"pep",group:"carb",name:"Phosphoenolpyruvate carboxykinase",code:"PCK1",pathway:"Gluconeogenesis",eq:"Oxaloacetate + GTP → phosphoenolpyruvate + GDP + CO₂",where:cytosol,cofactor:"Mg²⁺ / Mn²⁺",ref:"70263",note:"This view follows the cytosolic PCK1 route via malate export. Mitochondrial PCK2 provides an additional physiological route."},
  {from:"fbp",to:"f6p",group:"carb",name:"Fructose-1,6-bisphosphatase",code:"FBP1",pathway:"Gluconeogenesis",eq:"Fructose 1,6-bisphosphate + H₂O → fructose 6-phosphate + Pᵢ",where:cytosol,cofactor:"Mg²⁺",bend:.24,ref:"70263",note:"AMP and fructose 2,6-bisphosphate inhibit FBP1, coordinating it with PFK-1."},
  {from:"g6p",to:"g6pER",group:"carb",name:"Glucose-6-phosphate / phosphate exchange",code:"SLC37A4",pathway:"Gluconeogenesis",transport:true,eq:"Glucose 6-phosphate (cytosol) + Pᵢ (ER) ⇌ glucose 6-phosphate (ER) + Pᵢ (cytosol)",where:"Endoplasmic reticulum membrane",rev:true,ref:"70263"},
  {from:"g6pER",to:"glcER",group:"carb",name:"Glucose-6-phosphatase",code:"G6PC1",pathway:"Gluconeogenesis",eq:"Glucose 6-phosphate + H₂O → D-glucose + Pᵢ",where:er,cofactor:"None",ref:"70263",note:"The catalytic site faces the ER lumen. This is the final hydrolytic step of hepatic glucose production."},
  {from:"glcER",to:"glc",group:"carb",name:"Glucose export from the ER",code:"Glucose export",pathway:"Gluconeogenesis",transport:true,eq:"D-Glucose (ER lumen) → D-glucose (cytosol)",where:"Endoplasmic reticulum membrane",ref:"70263"}
);

// Open-chain Fischer projections keep sugar stereochemistry explicit in a small drawing.
function hexose(ketose,phosphate6,phosphate1) {
  const atoms={a:[103,5,ketose ? (phosphate1 ? "CH₂OPO₃²⁻" : "CH₂OH") : "CHO"],b:[103,34],c:[103,63],d:[103,92],e:[103,121],f:[103,152,phosphate6 ? "CH₂OPO₃²⁻" : "CH₂OH"]};
  const bonds=[["a","b"],["b","c"],["c","d"],["d","e"],["e","f"]];
  for (const [id,y,right] of [["b",34,true],["c",63,false],["d",92,true],["e",121,true]]) {
    if (ketose && id==="b") {atoms.bo=[151,y,"O"];bonds.push(["b","bo",2]);continue;}
    atoms[id+"o"]=[right ? 151 : 55,y,right ? "OH" : "HO"];
    atoms[id+"h"]=[right ? 55 : 151,y,"H"];
    bonds.push([id,id+"o"],[id,id+"h"]);
  }
  return molecule(ketose ? (phosphate1 ? "Fructose 1,6-bisphosphate" : "Fructose 6-phosphate") : phosphate6 ? "Glucose 6-phosphate" : "D-Glucose",atoms,bonds,"Open-chain Fischer projection. Horizontal bonds point toward the viewer; vertical bonds point away. The sugars also occur in cyclic forms.");
}
function triose(name,top,bottom,side="OH") {
  return molecule(name,{a:[103,16,top],b:[103,66],c:[103,116,bottom],o:[156,66,side],h:[50,66,"H"]},[["a","b"],["b","c"],["b","o"],["b","h"]],"Fischer projection with the natural D configuration.");
}
Object.assign(molecules,{
  glc:hexose(false,false,false),g6p:hexose(false,true,false),f6p:hexose(true,true,false),fbp:hexose(true,true,true),
  gap:triose("D-Glyceraldehyde 3-phosphate","CHO","CH₂OPO₃²⁻"),
  dhap:molecule("Dihydroxyacetone phosphate",{a:[103,16,"CH₂OH"],b:[103,66],c:[103,116,"CH₂OPO₃²⁻"],o:[156,66,"O"]},[["a","b"],["b","c"],["b","o",2]]),
  bpg:molecule("1,3-Bisphosphoglycerate",{a:[103,16],b:[103,66],c:[103,116,"CH₂OPO₃²⁻"],p:[47,16,"²⁻O₃PO"],ox:[158,16,"O"],o:[156,66,"OH"],h:[50,66,"H"]},[["a","b"],["b","c"],["a","p"],["a","ox",2],["b","o"],["b","h"]],"The C1 acyl phosphate and C3 phosphate ester are distinct."),
  pg3:triose("3-Phosphoglycerate",carboxylate,"CH₂OPO₃²⁻"),
  pg2:triose("2-Phosphoglycerate",carboxylate,"CH₂OH","OPO₃²⁻"),
  pep:molecule("Phosphoenolpyruvate",{a:[35,86,carboxylate],b:[103,58],c:[166,86,"CH₂"],p:[103,16,"OPO₃²⁻"]},[["a","b"],["b","c",2],["b","p"]])
});
Object.assign(moleculeForNode,{pyrC:"pyr",pyrIMS:"pyr",malC:"mal",oaaC:"oaa",g6pER:"g6p",glcER:"glc"});
Object.assign(chemistry,{
  "glc:g6p":{left:[["glc","f"]],right:[["g6p","f"]],change:"ATP transfers a phosphoryl group to the C6 hydroxyl group."},
  "g6p:f6p":{left:[["g6p","a b bo b-bo"]],right:[["f6p","a b bo b-bo"]],change:"The aldose carbonyl at C1 becomes a ketose carbonyl at C2 through an enediol intermediate."},
  "f6p:fbp":{left:[["f6p","a"]],right:[["fbp","a"]],change:"ATP phosphorylates the C1 hydroxyl, forming a second phosphate ester."},
  "fbp:gap":{left:[["fbp","c-d"]],right:[["gap","a"],["dhap","b-o o"]],change:"Cleavage of the C3–C4 bond yields the two three-carbon triose phosphates."},
  "dhap:gap":{left:[["dhap","a b-o o"]],right:[["gap","a b-o o"]],change:"A ketone at C2 is converted into an aldehyde at C1."},
  "gap:bpg":{left:[["gap","a"]],right:[["bpg","a-p p a-ox"]],change:"The C1 aldehyde is oxidized and inorganic phosphate is incorporated as an acyl phosphate. NAD⁺ becomes NADH."},
  "bpg:pg3":{left:[["bpg","a-p p"]],right:[["pg3","a"]],change:"The C1 phosphoryl group is transferred to ADP. A carboxylate and ATP are formed."},
  "pg3:pg2":{left:[["pg3","c o"]],right:[["pg2","c o b-o"]],change:"The phosphate ester moves from C3 to C2 through a 2,3-bisphosphoglycerate intermediate."},
  "pg2:pep":{left:[["pg2","b-c c"]],right:[["pep","b-c c"]],change:"Loss of water creates the C2=C3 double bond of the enol phosphate."},
  "pep:pyrC":{left:[["pep","b-p p b-c"]],right:[["pyr","b-o o"]],change:"Phosphoryl transfer to ADP is followed by enol-to-keto tautomerization to pyruvate."},
  "pyrC:pyrIMS":{left:[["pyr","","Pyruvate (cytosol)"]],right:[["pyr","","Pyruvate (IMS)"]],change:"Pyruvate crosses the outer membrane without a covalent structural change."},
  "pyrIMS:pyr":{left:[["pyr","","Pyruvate (IMS)"]],right:[["pyr","","Pyruvate (matrix)"]],change:"Proton-coupled transport through MPC1/2 moves pyruvate across the inner membrane."},
  "pyr:oaa":{left:[["pyr","c"]],right:[["oaa","c-d d"]],change:"Biotin carries an activated carboxyl group, which is added to the pyruvate methyl carbon."},
  "mal:malC":{left:[["mal","","Malate (matrix)"],["akg","","α-Ketoglutarate (cytosol)"]],right:[["mal","","Malate (cytosol)"],["akg","","α-Ketoglutarate (matrix)"]],change:"The carrier exchanges malate and α-ketoglutarate across the inner membrane. The outer membrane is permeable to these small metabolites via porins."},
  "malC:oaaC":{left:[["mal","b-o o"]],right:[["oaa","b-o o"]],change:"Cytosolic NAD⁺ oxidizes the secondary alcohol to a ketone, generating NADH."},
  "oaaC:pep":{left:[["oaa","d c-d b-o"]],right:[["pep","b-p p b-c"]],change:"Decarboxylation and GTP-dependent phosphorylation generate the enol phosphate."},
  "fbp:f6p":{left:[["fbp","a"]],right:[["f6p","a"]],change:"Hydrolysis removes the C1 phosphate as inorganic phosphate."},
  "g6p:g6pER":{left:[["g6p","","Glucose 6-P (cytosol)"]],right:[["g6p","","Glucose 6-P (ER lumen)"]],change:"Glucose 6-phosphate is transported into the ER in exchange for phosphate."},
  "g6pER:glcER":{left:[["g6p","f"]],right:[["glc","f"]],change:"Hydrolysis of the C6 phosphate ester releases glucose and inorganic phosphate in the ER lumen."},
  "glcER:glc":{left:[["glc","","Glucose (ER lumen)"]],right:[["glc","","Glucose (cytosol)"]],change:"Glucose returns to the cytosol without a covalent structural change."}
});

const structureTextContext = document.createElement("canvas").getContext("2d");
structureTextContext.font = "600 17px Arial, Helvetica, sans-serif";

function structureSvg(id, marks = "", curves = "") {
  const {name,atoms,bonds} = molecules[id];
  const active = new Set(marks.split(" "));
  const atomLabels=Object.entries(atoms).filter(([,atom])=>atom[2]).map(([atomId,[x,y,symbol]])=>{
    const neighbors=bonds.filter(([a,b])=>a===atomId || b===atomId)
      .map(([a,b])=>atoms[a===atomId ? b : a]);
    const pointsRight=neighbors.length===1 && neighbors[0][0]-x>Math.abs(neighbors[0][1]-y)*.6;
    const text=symbol===carboxylate && pointsRight ? "⁻OOC" : symbol;
    // Center the connected atom, rather than the entire condensed group, on the bond endpoint.
    const lastAtom=text==="⁻OOC" || text.startsWith("H") || text.endsWith("–S") || text==="HO" || text.startsWith("²⁻O₃PO") || text==="OHC" || text==="Me₂C" || text==="Orn–NH" || text==="RCO₂" || text==="γ-Glu–NH";
    const trimmed=text.replace(/(?:H[₀-₉]*|[₀-₉⁺⁻²³])+$/,"");
    const atomIndex=lastAtom ? Math.max(0,(trimmed.length||text.length)-1) : 0;
    const prefixWidth=structureTextContext.measureText(text.slice(0,atomIndex)).width;
    const atomWidth=structureTextContext.measureText(text[atomIndex]).width;
    const textWidth=structureTextContext.measureText(text).width;
    const left=x-prefixWidth-atomWidth/2;
    return {atomId,text,x:left,y,left:left-3,top:y-12,width:textWidth+6,height:24};
  });
  function line(a,b,highlight,offset=0) {
    const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
    const x=-dy/length*offset,y=dx/length*offset;
    const attr=`x1="${a[0]+x}" y1="${a[1]+y}" x2="${b[0]+x}" y2="${b[1]+y}"`;
    return `<line ${attr} class="${highlight ? "changed" : "bond"}"/>`;
  }
  const skeleton=bonds.map(([from,to,kind])=>{
    const a=atoms[from], b=atoms[to];
    const highlight=active.has(from+"-"+to)||active.has(to+"-"+from);
    if (kind===3) return line(a,b,highlight,-5)+line(a,b,highlight,0)+line(a,b,highlight,5);
    if (kind===2) return line(a,b,highlight,-2.5)+line(a,b,highlight,2.5);
    if (kind==="wedge" || kind==="hash") {
      const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
      const x=-dy/length*5.2,y=dx/length*5.2;
      if (kind==="wedge") return `<path d="M${a[0]} ${a[1]} L${b[0]+x} ${b[1]+y} L${b[0]-x} ${b[1]-y} Z" class="${highlight ? "changed-fill" : "bond-fill"}"/>`;
      return [0.20,0.36,0.52,0.68,0.84,1].map(t=>{
        const mx=a[0]+dx*t,my=a[1]+dy*t;
        return line([mx+x*t,my+y*t],[mx-x*t,my-y*t],highlight);
      }).join("");
    }
    return line(a,b,highlight);
  }).join("");
  const halo=Object.entries(atoms).filter(([id,atom])=>active.has(id)&&!atom[2]).map(([,p])=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" class="chem-halo"/>`).join("");
  // Opaque boxes clear the whole label area, including the open counters in O, C and P.
  const backgrounds=atomLabels.map(({left,top,width,height})=>
    `<rect x="${left}" y="${top}" width="${width}" height="${height}" class="atom-background"/>`).join("");
  const labels=atomLabels.map(({atomId,text,x,y})=>
    `<text x="${x}" y="${y}" class="${active.has(atomId) ? "changed-label" : ""}">${text}</text>`).join("");
  const pts=Object.values(atoms);
  let minX=Math.min(...pts.map(p=>p[0]-14),...atomLabels.map(l=>l.left-4));
  let maxX=Math.max(...pts.map(p=>p[0]+14),...atomLabels.map(l=>l.left+l.width+4));
  let minY=Math.min(...pts.map(p=>p[1]-14),...atomLabels.map(l=>l.top-4));
  let maxY=Math.max(...pts.map(p=>p[1]+14),...atomLabels.map(l=>l.top+l.height+4));
  const minW=180,minH=110;
  if(maxX-minX<minW){const pad=(minW-(maxX-minX))/2;minX-=pad;maxX+=pad;}
  if(maxY-minY<minH){const pad=(minH-(maxY-minY))/2;minY-=pad;maxY+=pad;}
  return `<svg class="chem-svg" viewBox="${minX} ${minY} ${maxX-minX} ${maxY-minY}" role="img" aria-label="${name} structure"><title>${name} structure</title>${halo}${skeleton}${curves}${backgrounds}${labels}</svg>`;
}
function structureCard([id,marks,label]) {
  const entry=molecules[id],rd=typeof rdkitStructures!=="undefined" && rdkitStructures[id];
  const name=label || entry?.name || id;
  let image=entry ? structureSvg(id,marks) : rd?.svg;
  if(image && !entry && marks) {
    const changed=new Set(marks.split(" "));
    image=image.replace(/<path\b[^>]*class='([^']+)'[^>]*>/g,(tag,classes)=>{
      if (!classes.split(" ").some(token=>changed.has(token))) return tag;
      return tag.replace(/(stroke|fill):#[0-9A-Fa-f]{6}/g,"$1:#b63760");
    });
  }
  if(!image)return `<figure class="chem-molecule chem-pool"><span>${name}</span></figure>`;
  return `<figure class="chem-molecule">${image}<figcaption>${name}</figcaption></figure>`;
}

function structureScheme(left,right,arrow) {
  const side = molecules => molecules.map(structureCard).join('<span class="chem-plus" aria-label="plus">+</span>');
  return `<div class="chem-scheme"><div class="chem-side">${side(left)}</div><span class="chem-arrow" aria-hidden="true">${arrow}</span><div class="chem-side">${side(right)}</div></div>`;
}
function reactionArrow(r) {
  return r.rev ? "⇌" : "→";
}
function reactionPreview(r) {
  const key=r.from+":"+r.to;
  const scheme=reactionDepiction(r,key);
  if(!scheme)return "";
  const left=scheme.left,right=scheme.right;
  const full=left.length>1 || right.length>1;
  const selected=scheme.selected;
  return `<section class="chem-preview" aria-label="Reaction structures"><div class="kicker">${scheme.title || "Structural change"}</div>
    ${structureScheme(left.slice(0,1),right.slice(0,1),reactionArrow(r))}
    ${scheme.change ? `<p>${scheme.change}</p>` : ""}
    ${full ? `<details class="full-structure"><summary>${selected ? "Show additional participants" : "Expanded structural diagram"}</summary>
      ${structureScheme(left,right,reactionArrow(r))}
      ${selected ? "" : '<p class="chem-note">Rose marks identify reacting groups and bonds. CoA, ACP and long hydrocarbon tails are abbreviated where shown.</p>'}
    </details>` : ""}
    ${scheme.mechanism ? `<details class="mechanism"><summary>Step-by-step mechanism</summary>${scheme.mechanism()}</details>` : ""}</section>`;

}

const mechanisms = {
  "oaa:citrate": () => {
    const curves=`<defs><marker id="electronTip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L8 4 L0 8 Z" class="changed-fill"/></marker></defs>
      <circle cx="130" cy="56" r="1.6" class="changed-fill"/><circle cx="135" cy="56" r="1.6" class="changed-fill"/>
      <path d="M138 54 C146 44 160 45 173 63" class="electron-flow" marker-end="url(#electronTip)"/>
      <path d="M180 51 C197 50 197 38 185 34" class="electron-flow" marker-end="url(#electronTip)"/>`;
    return `<ol class="mechanism-steps">
      <li><b>Enolization</b><p>An active-site base removes a proton from the acetyl methyl group, generating a nucleophilic enol(ate).</p></li>
      <li><b>C–C bond formation</b><p>The drawing uses the carbon-centered resonance contributor to show the electron flow. The nucleophilic carbon attacks the oxaloacetate carbonyl carbon, and the π electrons move onto oxygen. Protonation gives citryl-CoA.</p>
        <div class="chem-scheme mech-attack"><figure class="chem-molecule">${structureSvg("attack","d e e-f",curves)}<figcaption>Simplified electron flow</figcaption></figure><span class="chem-arrow" aria-hidden="true">→</span>${structureCard(["citryl","c-d c-o o"])}</div></li>
      <li><b>Thioester hydrolysis</b><p>Hydrolysis of citryl-CoA releases citrate and CoA-SH.</p>
        ${structureScheme([["citryl","e-s s"]],[["citrate","d-e e"],["coash","b"]],"→")}</li>
      </ol><a class="source" href="https://www.ebi.ac.uk/thornton-srv/m-csa/entry/078/" target="_blank" rel="noopener noreferrer">Catalytic mechanism reference</a>`;
  },
  "citrate:iso": () => `<ol class="mechanism-steps">
    <li><b>Dehydration</b><p>Citrate loses water to form the cis-aconitate double bond.</p>
      ${structureScheme([["citrate","c-o o b-c"]],[["acon","b-c"]],"⇌")}</li>
    <li><b>Stereospecific rehydration</b><p>Water adds back across the double bond in the alternate orientation, giving D-threo-isocitrate.</p>
      ${structureScheme([["acon","b-c"]],[["iso","b-o o b-c"]],"⇌")}</li>
    </ol><a class="source" href="https://www.ebi.ac.uk/thornton-srv/m-csa/entry/552/" target="_blank" rel="noopener noreferrer">Catalytic mechanism reference</a>`
};

// Rules describe selected liver control points, not a kinetic or whole-body model.
// Keep hormone inputs separate from reactions so later physiological presets can reuse them.
const regulationSources = {
  insulinF26:{url:"https://pubmed.ncbi.nlm.nih.gov/6296099/",label:"Pilkis et al., 1983",context:"Isolated rat hepatocytes; insulin and fructose 2,6-bisphosphate."},
  insulinPK:{url:"https://pubmed.ncbi.nlm.nih.gov/2158992/",label:"Assimacopoulos-Jeannet & Jeanrenaud, 1990",context:"Anesthetized rats; insulin and enzyme phosphorylation state."},
  fbp:{url:"https://pubmed.ncbi.nlm.nih.gov/6265919/",label:"Van Schaftingen & Hers, 1981",context:"Biochemical evidence for allosteric inhibition of FBP1."},
  glucagon:{url:"https://pubmed.ncbi.nlm.nih.gov/6312964/",label:"Bartrons et al., 1983",context:"Isolated rat hepatocytes; glucagon and enzyme interconversion."},
  insulinGCK:{url:"https://reactome.org/content/detail/R-HSA-9625124",label:"Reactome: GCK repression",context:"Curated human event inferred from mouse studies."},
  insulinPCK:{url:"https://reactome.org/content/detail/R-HSA-9623281",label:"Reactome: PCK1 transcription",context:"Curated human event inferred from mouse studies."},
  insulinG6PC:{url:"https://reactome.org/content/detail/R-HSA-9623192",label:"Reactome: G6PC expression",context:"Curated human event inferred from mouse studies."},
  transcription:{url:"https://pubmed.ncbi.nlm.nih.gov/26652733/",label:"Hill et al., 2016",context:"Cell and mouse studies of GR, CREB and CRTC2 cooperation."},
  adrenergic:{url:"https://pubmed.ncbi.nlm.nih.gov/6268188/",label:"Yorek et al., 1981",context:"Fasted rabbit hepatocytes; a β-adrenergic branch example."}
};
const rule=(direction,timescale,mechanism,...sources)=>({direction,timescale,mechanism,sources});
const hormones = {
  insulin:{name:"Insulin",family:"Peptide hormones",description:"Favors hepatic glycolysis and lowers gluconeogenic capacity. Activity rules assume glucose is available.",effects:{
    "GCK":rule(1,"hours","Insulin–AKT signaling relieves FOXO1-associated repression of GCK, increasing glucokinase expression.","insulinGCK"),
    "PFK-1":rule(1,"minutes","Insulin favors dephosphorylation of hepatic PFK-2/FBPase-2 (PFKFB1). Fructose 2,6-bisphosphate rises and allosterically activates PFK-1.","insulinF26"),
    "PKLR":rule(1,"minutes","Insulin favors dephosphorylation and activation of the liver pyruvate kinase isoform, supporting PEP conversion to pyruvate.","insulinPK"),
    "FBP1":rule(-1,"minutes","The insulin-associated rise in fructose 2,6-bisphosphate allosterically inhibits FBP1, opposing the gluconeogenic bypass of PFK-1.","insulinF26","fbp"),
    "PCK1":rule(-1,"hours","Insulin–AKT signaling phosphorylates FOXO1 and suppresses FOXO1/PGC-1α-dependent PCK1 transcription, lowering enzyme abundance over time.","insulinPCK"),
    "G6PC1":rule(-1,"hours","Insulin suppresses FOXO-mediated G6PC1 transcription, lowering glucose-6-phosphatase expression over time.","insulinG6PC")
  }},
  glucagon:{name:"Glucagon",family:"Peptide hormones",description:"Favors hepatic glucose production through rapid cAMP signaling and slower transcriptional responses.",effects:{
    "PFK-1":rule(-1,"minutes","Glucagon receptor–Gs–cAMP–PKA signaling phosphorylates hepatic PFKFB1. PFK-2 activity falls and FBPase-2 activity rises, lowering fructose 2,6-bisphosphate and PFK-1 activation.","glucagon"),
    "PKLR":rule(-1,"minutes","Glucagon–cAMP–PKA signaling phosphorylates and inhibits liver pyruvate kinase, reducing PEP recycling to pyruvate.","glucagon"),
    "FBP1":rule(1,"minutes","PKA-dependent regulation of hepatic PFKFB1 lowers fructose 2,6-bisphosphate. This relieves allosteric inhibition of FBP1.","glucagon","fbp"),
    "PCK1":rule(1,"hours","Glucagon–cAMP signaling engages CREB/CRTC2-dependent transcriptional programs that increase PCK1 expression; nuclear coactivators coordinate this response.","transcription"),
    "G6PC1":rule(1,"hours","Glucagon–cAMP signaling engages CREB/CRTC2 and cooperating transcription factors, increasing G6PC1 expression over time.","transcription")
  }},
  epinephrine:{name:"Epinephrine",family:"Catecholamines",description:"Selected β-adrenergic branch: inhibition of liver pyruvate kinase. Receptor balance and nutritional state shape the wider response.",effects:{
    "PKLR":rule(-1,"minutes","In this β-adrenergic branch example, epinephrine signaling through cAMP/PKA inhibits liver pyruvate kinase, preserving PEP for gluconeogenesis. The reference demonstrates β-receptor-sensitive inhibition in fasted rabbit hepatocytes.","adrenergic")
  }},
  cortisol:{name:"Cortisol",family:"Glucocorticoids",description:"Shows a slower glucocorticoid receptor response: increased gluconeogenic enzyme expression, coordinated with fasting signals.",effects:{
    "PCK1":rule(1,"hours","Cortisol activates the glucocorticoid receptor (GR). Nuclear GR and coactivators support PCK1 transcription, in cooperation with the glucagon/CREB program.","transcription"),
    "G6PC1":rule(1,"hours","GR and CRTC2 cooperate with promoter-bound CREB to support G6PC1 transcription, increasing glucose-6-phosphatase abundance over hours.","transcription")
  }}
};

// ===== Expansion: comprehensive human hepatocyte metabolic network (data) =====
const ims="Mitochondrial intermembrane space", outerMem="Outer mitochondrial membrane", erMem="ER membrane (cytosolic face)";
function N(id,name,group,x,y,location,o={}){nodes[id]={name,group,position:[x,y,0],location,...o};}
function mv(id,x,y){nodes[id].position=[x,y,0];}
function R(from,to,code,name,eq,where,o={}){reactions.push({from,to,code,name,eq,where,group:o.group||nodes[from].group,...o});}

// Separate catalytic protein residues from small-molecule cofactors on legacy entries.
for(const [code,cofactor,catalytic] of [
  ["ALDOB","None (class I aldolase)","Active-site lysine forms a Schiff-base intermediate"],
  ["GAPDH","NAD⁺","Active-site cysteine forms a thiohemiacetal / acyl-enzyme intermediate"],
  ["PGAM1","2,3-Bisphosphoglycerate (primer)","Active-site phosphohistidine transfers the phosphoryl group"]
]) {
  const rx=reactions.find(r=>r.code===code);
  if(rx){rx.cofactor=cofactor;rx.catalytic=catalytic;}
}

// ---- Re-lay existing TCA, glycolysis, gluconeogenesis & shuttle nodes for the enlarged mitochondrion ----
for(const [id,x,y] of [
  // Expanded TCA cycle in left half of enlarged mitochondrial matrix
  ["oaa",1.07,1.37],["citrate",2.1,2.65],["iso",4.0,2.25],["akg",4.95,0.65],
  ["scoa",4.45,-1.25],["succ",2.75,-2.35],["fum",0.85,-2.15],["mal",0.14,-1.30],
  ["pyr",-0.47,-0.07],["pyrIMS",-1.56,1.42],["acoa",0.72,2.97],["asp",0.2,-3.35],
  // Cytosolic glycolysis / gluconeogenesis column (x = -6.4)
  ["glc",-6.4,12.6],["g6p",-6.4,10.8],["f6p",-6.4,8.9],["fbp",-6.4,7.0],["gap",-6.4,5.2],["dhap",-4.0,6.1],
  ["bpg",-6.4,3.4],["pg3",-6.4,1.6],["pg2",-6.4,-0.2],["pep",-6.4,-2.0],["pyrC",-4.2,-0.8],["malC",-3.8,-4.2],["oaaC",-6.2,-4.2],
  ["g6pER",-3.43,11.60],["glcER",-1.20,11.60],
  // Cytosolic lipid / amino / nuc anchors
  ["citC",1.95,9.4],["acoaC",5.55,10.75],
  ["aspC",1.6,-8.8],["cAsp",-1.6,-11.8],
  // Ubiquinol embedded directly in inner mitochondrial membrane (y = -5.6)
  ["qh2",7.3,-5.6]
]) mv(id,x,y);
nodes.glc.anchor=true; nodes.g6p.anchor=true;
// Give PDH and malate dehydrogenase separate approaches to the TCA cycle.
nodes.pyr.labelWidth=74;
reactions.find(r=>r.code==="SLC25A1").bend=-.48;
reactions.find(r=>r.code==="PDH").site=[-.27,1.51];
// Separate the enzyme names on the adjacent blue and yellow arrows.
Object.assign(reactions.find(r=>r.code==="MDH2"),{site:[.76,-.1],labelSide:-1,labelLift:4,labelAfter:"pyr"});
Object.assign(reactions.find(r=>r.code==="GOT2"),{labelSide:1.25,labelLift:11});
// Leave room for G6PT at the left wall and route exported glucose above both substrates.
nodes.g6pER.labelWidth=nodes.glcER.labelWidth=74;
reactions.find(r=>r.code==="Glucose export").site=[-3.8,12.86];
reactions.find(r=>r.code==="Complex II").site=[4.8,-5.15];
reactions.find(r=>r.code==="Complex II").electron=true;
reactions.find(r=>r.code==="CAD").input="cpC";

// ---- Carbohydrate: glycogen, PPP, dietary hexoses (fructose, galactose), lactate, malic enzyme ----
N("g1p","Glucose 1-phosphate","carb",-9.0,11.6,cytosol,{label:"Glucose 1-P"});
N("udpg","UDP-glucose","carb",-11.6,11.6,cytosol);
N("glycogen","Glycogen","carb",-14.0,11.6,cytosol,{anchor:true,info:"Branched α-1,4 / α-1,6 glucose polymer storing hepatic glucose. Built from UDP-glucose (GYS2) and mobilised to glucose 1-phosphate (PYGL) to maintain blood glucose via G6PC1."});
N("gal","D-Galactose","carb",-9.0,13.0,cytosol,{info:"Dietary galactose from lactose enters hepatic carbohydrate metabolism via the Leloir pathway (GALK1, GALT, GALE) to form glucose 1-phosphate."});
N("fru","D-Fructose","carb",-4.0,8.2,cytosol,{info:"Dietary fructose is rapidly phosphorylated in liver by ketohexokinase (KHK) to fructose 1-phosphate, bypassing the PFK-1 control point."});
N("f1p","Fructose 1-phosphate","carb",-4.0,7.1,cytosol,{label:"Fructose 1-P"});
N("pgl","6-Phosphogluconolactone","carb",-9.0,8.6,cytosol,{label:"6-P-gluconolactone"});
N("pg6","6-Phosphogluconate","carb",-11.6,8.6,cytosol);
N("ru5p","Ribulose 5-phosphate","carb",-14.0,8.6,cytosol,{label:"Ribulose 5-P"});
N("r5p","Ribose 5-phosphate","carb",-14.0,6.6,cytosol,{label:"Ribose 5-P",anchor:true,info:"Pentose precursor for nucleotides: PRPS1 converts it to PRPP, the activated sugar for de novo purine, pyrimidine and salvage pathways."});
N("xu5p","Xylulose 5-phosphate","carb",-11.6,6.6,cytosol,{label:"Xylulose 5-P"});
N("s7p","Sedoheptulose 7-phosphate","carb",-14.0,4.6,cytosol,{label:"Sedoheptulose 7-P"});
N("e4p","Erythrose 4-phosphate","carb",-11.6,4.6,cytosol,{label:"Erythrose 4-P"});
N("lac","L-Lactate","carb",-4.2,-2.4,cytosol,{info:"Lactate from exercising muscle and erythrocytes returns to the liver (Cori cycle) and is oxidised to pyruvate for gluconeogenesis."});
N("nadph","NADPH","energy",-10.3,10.1,cytosol,{anchor:true,label:"NADPH (cytosol)",info:"Generated by the oxidative pentose phosphate pathway (G6PD, PGD) and cytosolic malic enzyme (ME1); powers fatty acid synthase, HMG-CoA reductase, ribonucleotide reductase, CYP7A1 and glutathione reduction."});

// ---- Lipid: fatty acid synthesis, glycerol/TAG/phospholipids, cholesterol & bile acids/esters (cytosol/ER) ----
N("mcoa","Malonyl-CoA","lipid",5.55,7.05,cytosol,{anchor:true,info:"First committed intermediate of fatty acid synthesis. Also allosterically inhibits CPT1 on the outer mitochondrial membrane so newly made fatty acids are not immediately oxidised."});
// ACP is a mobile domain of mammalian FASN. The same carrier receives
// the C2 primer and later the C4–C16 products, represented by one pool.
N("fasAcyl","Acyl-ACP","lipid",10.65,10.75,cytosol,{anchor:true,molecule:"fasAcyl",info:"The ACP arm carries the acetyl primer or a growing saturated chain. At C16, the thioesterase releases palmitate."});
N("fasKS","Acyl-KS","lipid",9.45,8.88,cytosol,{molecule:"fasKS",info:"The KS active-site cysteine holds the primer or growing acyl group. ACP is now free to accept malonyl."});
N("fasMal","Malonyl-ACP","lipid",8.8,7.05,cytosol,{molecule:"malonylACP",info:"Three carbons enter on malonyl-ACP. Two stay in the growing chain and the third leaves as CO₂."});
N("fasKeto","β-Ketoacyl-ACP","lipid",12.45,7.05,cytosol,{molecule:"fasKeto",info:"The first four-carbon product is acetoacetyl-ACP. Its β-carbonyl is reduced by KR."});
N("fasHydroxy","D-β-Hydroxyacyl-ACP","lipid",16.5,7.05,cytosol,{molecule:"fasHydroxy",info:"Fatty acid synthesis produces the D isomer. Mitochondrial β-oxidation uses the L isomer on CoA."});
N("fasEnoyl","trans-Δ²-Enoyl-ACP","lipid",15.25,8.88,cytosol,{molecule:"fasEnoyl",info:"The trans double bond lies between C2 and C3. Enoyl reductase uses NADPH to saturate it."});
N("pal","Palmitate","lipid",15.35,10.75,cytosol,{anchor:true});
N("palCoA","Palmitoyl-CoA","lipid",19.7,10.75,cytosol,{anchor:true,info:"Activated long-chain fatty acid (C16). Commits to triacylglycerol/phospholipid esterification, cholesterol esterification, or enters mitochondria via CPT1 for β-oxidation."});
N("glyc","Glycerol","lipid",1,13.6,cytosol,{info:"Released from adipose lipolysis and carried to the liver; hepatic glycerol kinase (GK) phosphorylates it to glycerol 3-phosphate for gluconeogenesis or lipid synthesis."});
N("g3p","Glycerol 3-phosphate","lipid",3.65,13.6,cytosol,{anchor:true,label:"Glycerol 3-P"});
N("lpa","Lysophosphatidate","lipid",6.95,13.6,cytosol);
N("pa","Phosphatidate","lipid",10.2,13.6,cytosol);
N("dag","Diacylglycerol","lipid",13.25,13.6,cytosol);
N("tag","Triacylglycerol","lipid",17.25,13.6,cytosol,{anchor:true,info:"Three fatty acids esterified to glycerol; stored in lipid droplets or packaged into VLDL for export."});
N("pchol","Phosphatidylcholine","lipid",12.9,12.18,cytosol,{label:"Phosphatidylcholine",info:"Major glycerophospholipid of hepatocyte membranes and VLDL lipoprotein monolayers, synthesised from DAG and CDP-choline (Kennedy pathway)."});
N("hmgC","HMG-CoA","lipid",4.9,15.85,cytosol,{label:"HMG-CoA (cytosol)"});
N("mev","Mevalonate","lipid",7.65,15.85,cytosol);
N("ipp","Isopentenyl pyrophosphate","lipid",10.45,15.85,cytosol,{label:"Isopentenyl-PP"});
N("sq","Squalene","lipid",13.3,15.85,cytosol);
N("chol","Cholesterol","lipid",16,15.85,cytosol,{anchor:true,info:"C27 sterol built from cytosolic acetyl-CoA; precursor of bile acids, cholesteryl esters (VLDL), steroid hormones and membrane lipid order."});
N("bile","Cholate (bile acid)","lipid",19.7,16.25,cytosol,{anchor:true,label:"Bile acids (Cholate)",info:"Primary bile acids synthesised exclusively in the liver (rate-limiting CYP7A1) for cholesterol excretion and dietary lipid emulsification."});
N("chole","Cholesteryl ester","lipid",19.7,14.95,cytosol,{label:"Cholesteryl ester",info:"Hydrophobic storage/transport form made by ACAT2/SOAT2 in the ER for packaging into hepatic VLDL."});

// ---- Lipid in enlarged mitochondrion: carnitine shuttle, β-oxidation (explicit Cₙ -> Cₙ₋₂ spiral), ketone bodies ----
N("palCarn","Palmitoylcarnitine","lipid",16.4,4.95,ims,{label:"Palmitoylcarnitine (IMS)"});
N("palCarnM","Palmitoylcarnitine","lipid",18.2,3.65,matrix,{label:"Palmitoylcarnitine (matrix)"});
N("facoaM","Fatty acyl-CoA (Cₙ)","lipid",14.6,3.65,matrix,{label:"Acyl-CoA (Cₙ, matrix)",anchor:true,info:"Starts as palmitoyl-CoA (C16) from CPT2. Each β-oxidation turn cleaves two carbons off as acetyl-CoA, yielding a shortened Acyl-CoA (Cₙ₋₂) that re-enters this node."});
N("facoaShort","Fatty acyl-CoA (Cₙ₋₂)","lipid",14.6,2.75,matrix,{label:"Acyl-CoA (Cₙ₋₂)",info:"Two-carbon-shortened fatty acyl-CoA released by 3-ketoacyl-CoA thiolase (HADHB). Re-enters the next β-oxidation spiral (7 turns for C16 → 8 acetyl-CoA)."});
N("enoyl","trans-Δ²-Enoyl-CoA","lipid",10.2,3.65,matrix);
N("hacoa","L-3-Hydroxyacyl-CoA","lipid",10.2,1.8,matrix);
N("kacoa","3-Ketoacyl-CoA","lipid",14.6,1.8,matrix);
N("acoaB","Acetyl-CoA","lipid",18.2,1.8,matrix,{label:"Acetyl-CoA (matrix pool)",anchor:true,same:"acoa",info:"Same mitochondrial matrix acetyl-CoA pool as the node feeding citrate synthase; drawn a second time beside β-oxidation and ketogenesis for layout clarity."});
N("aacoaM","Acetoacetyl-CoA","lipid",18.2,0.2,matrix);
N("hmgM","HMG-CoA","lipid",14.8,0.2,matrix,{label:"HMG-CoA (matrix)"});
N("acac","Acetoacetate","lipid",11.4,0.2,matrix,{anchor:true});
N("bhb","D-3-Hydroxybutyrate","lipid",8.4,0.2,matrix,{anchor:true,info:"Ketone bodies exported from liver to blood during fasting as fuel for brain, heart and skeletal muscle when acetyl-CoA exceeds TCA cycle capacity."});

// ---- Amino acids, heme synthesis, glutathione & urea cycle (with local pool twins to eliminate long cross-map diagonals) ----
N("alaC","L-Alanine","amino",-4.2,1.2,cytosol,{anchor:true,info:"Carries muscle nitrogen and carbon to the liver (glucose–alanine cycle) and is transaminated to pyruvate by ALT1."});
N("ser","L-Serine","amino",-9.6,1.6,cytosol,{anchor:true});
N("glycine","Glycine","amino",-12.6,1.6,cytosol,{label:"Glycine",info:"Supplies C4, C5 and N7 of the purine ring (GART), condenses with succinyl-CoA for heme synthesis (ALAS1), and participates in glutathione & one-carbon metabolism."});
N("mthf","5,10-Methylene-THF","amino",-11.2,-0.4,cytosol,{label:"5,10-Methylene-THF",info:"One-carbon carrier derived from serine via SHMT; supplies the methyl group of dTMP and formyl-THF for purine assembly."});
N("cys","L-Cysteine","amino",-9.6,-1.4,cytosol,{info:"Synthesised in liver from serine and methionine-derived homocysteine via transsulfuration (CBS, CTH); rate-limiting precursor for glutathione."});
N("gsh","Glutathione (GSH)","amino",-12.6,-2.4,cytosol,{label:"Glutathione (GSH)",info:"Glutathione peroxidase uses GSH to reduce peroxides, forming GSSG. Glutathione reductase (GSR) uses NADPH to convert GSSG back to two GSH molecules."});
N("alaHeme","δ-Aminolevulinate","amino",5.9,-3.4,matrix,{label:"δ-ALA → Heme",info:"First committed intermediate of hepatic heme biosynthesis (ALAS1 in matrix: glycine + succinyl-CoA), linking the TCA cycle to cytochrome and hemoglobin porphyrins."});

N("gluC","L-Glutamate","amino",-2.2,-9.2,cytosol,{label:"Glutamate (cytosol)",anchor:true});
N("proC","L-Proline","amino",-5.6,-9.6,cytosol,{info:"The cytosolic pool can receive proline synthesized from glutamate in mitochondria."});
N("akgC","α-Ketoglutarate","amino",-5.6,-8.4,cytosol,{label:"α-Ketoglutarate (cytosol)"});
N("glnC","L-Glutamine","amino",4.8,-9.0,cytosol,{label:"Glutamine (cytosol)",anchor:true,info:"Major inter-organ nitrogen carrier and amide-nitrogen donor for purine (PPAT, PFAS, GMPS), pyrimidine (CAD CPS2, CTPS1) and asparagine (ASNS) synthesis."});
N("asnC","L-Asparagine","amino",1.6,-10.0,cytosol,{info:"Synthesised from L-aspartate and glutamine by ATP-dependent asparagine synthetase (ASNS)."});
N("fumM2","Fumarate","amino",-1.6,-4.9,cytosol,{label:"Fumarate (cytosol pool)",same:"fumC",info:"Same cytosolic fumarate pool released by ASL (urea cycle), ADSL (purines) and tyrosine catabolism; drawn beside malate so FH·c links cleanly to gluconeogenesis without crossing the mitochondrion."});

N("gluM","L-Glutamate","amino",7.4,-1.3,matrix,{label:"Glutamate (matrix)",anchor:true,info:"Central mitochondrial amino-group hub where transamination, oxidative deamination (GLUD1) and glutaminase (GLS) converge."});
N("glnM","L-Glutamine","amino",9.3,-1.2,matrix,{label:"Glutamine (matrix pool)",same:"glnC",info:"Cytosolic glutamine imported into hepatic mitochondria for hydrolysis by glutaminase (GLS). Click to see its link to the cytosolic glutamine pool."});
// Keep the existing route keys for links. Hepatic oxidation starts from the keto acids.
N("val","α-Ketoisovalerate (from valine)","amino",7.8,-2.7,matrix,{label:"KIV (Val)",molecule:"kiv",info:"Valine transfers its nitrogen to 2-oxoglutarate mainly outside the liver. The liver can oxidize the resulting five-carbon keto acid, KIV."});
N("ile","(S)-3-Methyl-2-oxopentanoate (from isoleucine)","amino",10.0,-2.7,matrix,{label:"KMV (Ile)",molecule:"kmv",info:"KMV is the six-carbon keto acid formed by transamination of isoleucine, predominantly in extrahepatic tissues such as muscle."});
N("leu","α-Ketoisocaproate (from leucine)","amino",18.2,-1.3,matrix,{label:"KIC (Leu)",molecule:"kic",info:"Muscle BCAT2 converts leucine to α-ketoisocaproate (KIC). Hepatocytes have little BCAT activity but can oxidize circulating KIC."});
N("ppcoa","Propionyl-CoA","amino",8.2,-3.9,matrix,{info:"Valine, isoleucine, methionine, threonine, odd-chain fatty acids and thymine degradation converge on propionyl-CoA → methylmalonyl-CoA → succinyl-CoA."});
N("nh4M","Ammonium","amino",11.4,-2.9,matrix,{label:"Ammonium (matrix)"});
N("cpM","Carbamoyl phosphate","amino",14.2,-2.9,matrix,{label:"Carbamoyl-P (matrix)"});
N("citM","L-Citrulline","amino",17.2,-2.9,matrix,{label:"Citrulline (matrix)"});
N("ornM","L-Ornithine","amino",15.8,-1.5,matrix,{label:"Ornithine (matrix)"});
N("nag","N-Acetylglutamate","amino",12.8,-1.5,matrix,{info:"Obligate allosteric activator of mitochondrial CPS1; made by NAGS from glutamate and acetyl-CoA and stimulated by arginine."});

// Cytosolic urea cycle positioned cleanly under the x=15.8 membrane corridor between Complex IV & ATP synthase
N("citrC","L-Citrulline","amino",12.2,-9.6,cytosol,{label:"Citrulline (cytosol)"});
N("aspUrea","L-Aspartate","amino",14.1,-8.55,cytosol,{label:"Aspartate (cytosol pool)",same:"aspC",info:"Same cytosolic aspartate pool (from Citrin/GOT1); drawn above ASS1 to show nitrogen entry into the urea cycle cleanly."});
N("argsucc","Argininosuccinate","amino",16.0,-9.6,cytosol);
N("arg","L-Arginine","amino",16.0,-12.4,cytosol,{anchor:true});
N("ornC","L-Ornithine","amino",12.2,-12.4,cytosol,{label:"Ornithine (cytosol)"});
N("urea","Urea","amino",14.1,-14.0,cytosol,{anchor:true,info:"Non-toxic nitrogen end product carrying one N from mitochondrial NH₄⁺ and one N from aspartate; excreted by the kidney."});
N("fumC","Fumarate","amino",19.2,-9.6,cytosol,{label:"Fumarate (cytosol)",anchor:true,info:"Released by the urea cycle (ASL), purine synthesis (ADSL) and tyrosine catabolism; cytosolic fumarase (FH·c) converts it to malate for gluconeogenesis."});
N("phe","L-Phenylalanine","amino",19.8,-14.0,cytosol);
N("tyr","L-Tyrosine","amino",19.8,-11.8,cytosol);

// ---- Nucleotides ----
N("prpp","5-Phosphoribosyl 1-pyrophosphate","nuc",-17.6,6.6,cytosol,{label:"PRPP",anchor:true,info:"Shared activated ribose donor for de novo purine synthesis (PPAT), purine salvage (HPRT1, APRT) and pyrimidine synthesis (UMPS)."});
for(const [id,name,y,label] of [
  ["pra","5-Phosphoribosylamine",5.0],["gar","Glycinamide ribonucleotide",3.4,"GAR"],
  ["fgar","Formylglycinamide ribonucleotide",1.8,"FGAR"],["fgam","Formylglycinamidine ribonucleotide",0.2,"FGAM"],
  ["air","5-Aminoimidazole ribonucleotide",-1.4,"AIR"],["cair","Carboxyaminoimidazole ribonucleotide",-3.0,"CAIR"],
  ["saicar","SAICAR",-4.6,"SAICAR"],["aicar","AICAR",-6.2,"AICAR"],["faicar","FAICAR",-7.8,"FAICAR"]
]) N(id,name,"nuc",-19.4,y,cytosol,{label});
N("imp","Inosine monophosphate","nuc",-19.4,-9.4,cytosol,{label:"IMP",anchor:true,info:"Branch point of purine biosynthesis: aspartate and GTP drive AMP formation, whereas NAD⁺ and ATP drive GMP formation, keeping adenine and guanine pools balanced."});
N("xmp","Xanthosine monophosphate","nuc",-17.4,-9.4,cytosol,{label:"XMP"});
N("gmp","Guanosine monophosphate","nuc",-16.0,-9.4,cytosol,{label:"GMP",anchor:true});
N("sampa","Adenylosuccinate","nuc",-17.4,-11.2,cytosol);
N("amp","Adenosine monophosphate","nuc",-16.0,-11.2,cytosol,{label:"AMP",anchor:true});
N("ade","Adenine","nuc",-16.0,-13.0,cytosol,{info:"Free purine base recycled directly to AMP by adenine phosphoribosyltransferase (APRT) using PRPP."});
N("ino","Inosine","nuc",-21.8,-9.4,cytosol);
N("hyp","Hypoxanthine","nuc",-21.8,-11.2,cytosol);
N("xan","Xanthine","nuc",-21.8,-13.0,cytosol);
N("ura","Urate","nuc",-19.4,-13.0,cytosol,{anchor:true,label:"Urate (uric acid)",info:"Terminal product of purine catabolism in humans, excreted in urine."});
N("cpC","Carbamoyl phosphate","nuc",0.6,-11.2,cytosol,{label:"Carbamoyl-P (cytosol)",info:"Synthesised in the cytosol by CAD (CPS2) using glutamine for pyrimidine biosynthesis — completely separate from mitochondrial CPS1 of the urea cycle."});
N("dho","Dihydroorotate","nuc",-4.0,-11.8,cytosol);
N("oro","Orotate","nuc",-6.4,-11.8,cytosol);
N("omp","Orotidine 5′-monophosphate","nuc",-8.8,-11.8,cytosol,{label:"OMP"});
N("ump","Uridine monophosphate","nuc",-11.2,-11.8,cytosol,{label:"UMP",anchor:true});
N("udp","Uridine diphosphate","nuc",-11.2,-13.4,cytosol,{label:"UDP"});
N("utp","Uridine triphosphate","nuc",-8.8,-13.4,cytosol,{label:"UTP",anchor:true,info:"Activates glucose for glycogen synthesis (UDP-glucose), serves as precursor of CTP, and feedback-inhibits CAD (CPS2)."});
N("ctp","Cytidine triphosphate","nuc",-6.4,-13.4,cytosol,{label:"CTP",anchor:true});
N("dump","dUMP","nuc",-11.2,-14.9,cytosol);
N("dtmp","dTMP","nuc",-8.8,-14.9,cytosol,{anchor:true});
N("baba","β-Aminoisobutyrate","nuc",-4.8,-14.9,cytosol,{label:"β-Aminoisobutyrate",info:"Reductive pyrimidine degradation product of thymine/dTMP that converts to methylmalonyl-CoA and enters the TCA cycle as succinyl-CoA."});

// ---- Energy: respiratory chain & ATP synthase aligned to transmembrane complexes on inner membrane (y = -5.6) ----
N("nadhM","NADH","energy",0.7,-4.3,matrix,{label:"NADH (matrix)",anchor:true,info:"Generated by PDH, IDH3, OGDH, MDH2, β-oxidation (HADHA) and GLUD1; donates two electrons to Complex I (L-shaped membrane complex) to pump 4 H⁺."});
N("cytcR","Cytochrome c (reduced)","energy",12.1,-6.45,ims,{label:"Cytochrome c (Fe²⁺)",desc:"Small soluble heme protein in the intermembrane space that transfers single electrons from Complex III to Complex IV."});
N("o2","Oxygen","energy",13.2,-4.25,matrix,{label:"O₂"});
N("h2o","Water","energy",15.1,-4.25,matrix,{label:"H₂O"});
N("hIMS","Proton gradient","energy",17.6,-6.55,ims,{label:"H⁺ gradient (Δp, IMS)",anchor:true,desc:"Electrochemical proton-motive force (Δp), with contributions from the membrane potential and the pH difference, generated across the inner membrane by Complexes I, III and IV to drive F₀F₁ ATP synthase."});
N("adpM","ADP","energy",16.5,-3.75,matrix,{label:"ADP + Pᵢ (matrix)"});
N("atpM","ATP","energy",18.7,-3.75,matrix,{label:"ATP (matrix)",anchor:true});
N("atpC","ATP","energy",22.4,-8.0,cytosol,{label:"ATP (cytosol)",anchor:true,info:"Exported across the inner membrane by adenine nucleotide translocase (ANT) in exchange for ADP, alongside Pᵢ import by PiC (SLC25A3)."});

Object.assign(moleculeForNode,{
  acoaB:"acoa",aacoaM:"aacoa",gluM:"glu",gluC:"glu",akgC:"akg",cpM:"carbp",cpC:"carbp",fumC:"fum",fumM2:"fum",hmgC:"hmg",hmgM:"hmg",
  facoaM:"acylCoA",facoaShort:"acylShort",palCoA:"acylCoA",palCarn:"acylCarn",palCarnM:"acylCarn",
  alaC:"ala",ser:"ser",glycine:"gly",glnC:"gln",glnM:"gln",aspUrea:"asp",citM:"cit",citrC:"cit",ornM:"orn",ornC:"orn",nh4M:"nh4",
  r5p:"r5p",ru5p:"ru5p",xu5p:"xu5p",s7p:"s7p",e4p:"e4p",pg6:"pg6",lac:"lac",
  nadhM:"nadh",nadph:"nadph",adpM:"adp",atpM:"atp",atpC:"atp",
  proC:"pro",asnC:"asn"
});

// ---- Reactions ----
// crossType (optional): "carbon" | "nitrogen" | "redox" | "energy" for cross-pathway coupling categorization
// multi (optional): true for condensed multi-step arrows; steps: array of constituent enzyme steps
R("g6p","g1p","PGM1","Phosphoglucomutase","Glucose 6-phosphate ⇌ glucose 1-phosphate",cytosol,{pathway:"Glycogen metabolism",rev:true,cofactor:"Mg²⁺; glucose 1,6-bisphosphate (primer)",catalytic:"Active-site phosphoserine",kegg:"hsa00500",mode:"amph"});
R("g1p","udpg","UGP2","UDP-glucose pyrophosphorylase","Glucose 1-phosphate + UTP → UDP-glucose + PPᵢ",cytosol,{pathway:"Glycogen synthesis",cofactor:"Mg²⁺",kegg:"hsa00520",mode:"ana",links:["utp"],crossType:"energy",note:"UTP activates glucose 1-phosphate; hydrolysis of PPᵢ makes glycogen precursor activation effectively irreversible."});
R("udpg","glycogen","GYS2","Glycogen synthase (liver)","UDP-glucose + glycogen(n) → glycogen(n+1) + UDP",cytosol,{pathway:"Glycogen synthesis",cofactor:"Glycogenin primer",kegg:"hsa00500",mode:"ana"});
R("glycogen","g1p","PYGL","Glycogen phosphorylase (liver)","Glycogen(n) + Pᵢ → glycogen(n−1) + glucose 1-phosphate",cytosol,{pathway:"Glycogenolysis",cofactor:"Pyridoxal phosphate (general acid–base catalyst)",bend:-.38,kegg:"hsa00500",mode:"cat",note:"Phosphorolysis conserves glycosidic bond energy, releasing a phosphorylated hexose without consuming ATP."});
R("gal","g1p","GALK1/GALT","Galactose Leloir pathway","D-Galactose + ATP → galactose 1-P → glucose 1-P + ADP (3 steps via UDP-galactose)",cytosol,{pathway:"Dietary hexose entry",cofactor:"Mg²⁺; NAD⁺ (GALE)",kegg:"hsa00052",mode:"cat",links:["udpg"],multi:true,steps:["1. GALK1 (galactokinase): D-galactose + ATP → galactose 1-P + ADP","2. GALT (uridyltransferase): galactose 1-P + UDP-glucose ⇌ UDP-galactose + glucose 1-P","3. GALE (epimerase): UDP-galactose ⇌ UDP-glucose"],note:"Feeds dietary galactose from lactose directly into hepatic glucose 1-phosphate and glycogen/glycolysis."});
R("fru","f1p","KHK","Ketohexokinase (hepatic fructokinase)","D-Fructose + ATP → fructose 1-phosphate + ADP + H⁺",cytosol,{pathway:"Dietary hexose entry",cofactor:"Mg²⁺",kegg:"hsa00051",mode:"cat",note:"Liver-enriched enzyme that phosphorylates fructose rapidly without PFK-1 feedback inhibition."});
R("f1p","dhap","ALDOB·F1P","Aldolase B & triokinase (fructose 1-P entry)","Fructose 1-phosphate → DHAP + D-glyceraldehyde (→ GAP via TKFC + ATP)",cytosol,{pathway:"Dietary hexose entry",catalytic:"Active-site lysine Schiff base",output:"gap",kegg:"hsa00051",mode:"cat",multi:true,steps:["1. ALDOB: fructose 1-phosphate ⇌ DHAP + D-glyceraldehyde","2. TKFC (triokinase): D-glyceraldehyde + ATP → D-glyceraldehyde 3-phosphate + ADP"]});
R("g6p","pgl","G6PD","Glucose-6-phosphate dehydrogenase","Glucose 6-phosphate + NADP⁺ → 6-phosphogluconolactone + NADPH + H⁺",cytosol,{pathway:"Pentose phosphate pathway (oxidative)",cofactor:"NADP⁺",output:"nadph",kegg:"hsa00030",mode:"cat",crossType:"redox",note:"Committed, rate-limiting step of the pentose phosphate pathway; governed primarily by the cytosolic NADP⁺/NADPH ratio."});
R("pgl","pg6","PGLS","6-Phosphogluconolactonase","6-Phosphogluconolactone + H₂O → 6-phosphogluconate + H⁺",cytosol,{pathway:"Pentose phosphate pathway (oxidative)",kegg:"hsa00030",mode:"cat"});
R("pg6","ru5p","PGD","6-Phosphogluconate dehydrogenase","6-Phosphogluconate + NADP⁺ → ribulose 5-phosphate + CO₂ + NADPH",cytosol,{pathway:"Pentose phosphate pathway (oxidative)",cofactor:"NADP⁺; Mg²⁺",output:"nadph",kegg:"hsa00030",mode:"cat",crossType:"redox"});
R("ru5p","r5p","RPIA","Ribose-5-phosphate isomerase","Ribulose 5-phosphate ⇌ ribose 5-phosphate",cytosol,{pathway:"Pentose phosphate pathway (non-oxidative)",rev:true,kegg:"hsa00030",mode:"amph"});
R("ru5p","xu5p","RPE","Ribulose-5-phosphate 3-epimerase","Ribulose 5-phosphate ⇌ xylulose 5-phosphate",cytosol,{pathway:"Pentose phosphate pathway (non-oxidative)",rev:true,kegg:"hsa00030",mode:"amph"});
R("r5p","s7p","TKT","Transketolase","Ribose 5-phosphate + xylulose 5-phosphate ⇌ sedoheptulose 7-phosphate + glyceraldehyde 3-phosphate",cytosol,{pathway:"Pentose phosphate pathway (non-oxidative)",rev:true,cofactor:"Thiamine pyrophosphate (TPP); Mg²⁺",input:"xu5p",output:"gap",kegg:"hsa00030",mode:"amph"});
R("s7p","e4p","TALDO1","Transaldolase","Sedoheptulose 7-phosphate + glyceraldehyde 3-phosphate ⇌ erythrose 4-phosphate + fructose 6-phosphate",cytosol,{pathway:"Pentose phosphate pathway (non-oxidative)",rev:true,catalytic:"Active-site lysine forms a Schiff base with sedoheptulose 7-P",kegg:"hsa00030",mode:"amph",links:["gap","f6p"],note:"Returns excess pentose carbon to the glycolytic column as fructose 6-phosphate and glyceraldehyde 3-phosphate."});
R("e4p","f6p","TKT·2","Transketolase (second reaction)","Erythrose 4-phosphate + xylulose 5-phosphate ⇌ fructose 6-phosphate + glyceraldehyde 3-phosphate",cytosol,{pathway:"Pentose phosphate pathway (non-oxidative)",rev:true,cofactor:"Thiamine pyrophosphate (TPP); Mg²⁺",input:"xu5p",output:"gap",kegg:"hsa00030",mode:"amph"});
R("r5p","prpp","PRPS1","PRPP synthetase","Ribose 5-phosphate + ATP → PRPP + AMP",cytosol,{group:"nuc",pathway:"Nucleotide precursor",cofactor:"Mg²⁺",kegg:"hsa00030",mode:"ana",crossType:"carbon",note:"Transfers a pyrophosphoryl group from ATP to C1 of ribose 5-phosphate, coupling PPP carbon to nucleotide biosynthesis."});
R("pyrC","lac","LDH","Lactate dehydrogenase","Pyruvate + NADH + H⁺ ⇌ L-lactate + NAD⁺",cytosol,{group:"carb",pathway:"Cori cycle",rev:true,cofactor:"NAD⁺/NADH",kegg:"hsa00010",mode:"amph"});
R("malC","pyrC","ME1","Cytosolic malic enzyme","L-Malate + NADP⁺ → pyruvate + CO₂ + NADPH",cytosol,{group:"carb",pathway:"Citrate–pyruvate shuttle",cofactor:"NADP⁺; Mg²⁺/Mn²⁺",bend:.35,kegg:"hsa00620",mode:"ana",links:["nadph"],crossType:"redox",note:"Completes the citrate–pyruvate shuttle: returns OAA-derived malate to pyruvate while generating cytosolic NADPH for fatty acid synthesis."});
R("pyrC","alaC","ALT1","Alanine aminotransferase","Pyruvate + L-glutamate ⇌ L-alanine + α-ketoglutarate",cytosol,{group:"amino",pathway:"Transamination",rev:true,cofactor:"Pyridoxal phosphate (PLP)",kegg:"hsa00250",mode:"amph",links:["gluC","akgC"],crossType:"nitrogen"});
R("pg3","ser","PHGDH","Serine biosynthesis (3 steps)","3-Phosphoglycerate + NAD⁺ + L-glutamate → L-serine + NADH + α-ketoglutarate + Pᵢ",cytosol,{group:"amino",pathway:"Serine biosynthesis",cofactor:"NAD⁺ (PHGDH); PLP (PSAT1)",kegg:"hsa00260",mode:"ana",crossType:"carbon",multi:true,steps:["1. PHGDH: 3-phosphoglycerate + NAD⁺ → 3-phosphohydroxypyruvate + NADH","2. PSAT1: 3-phosphohydroxypyruvate + L-glutamate → 3-phosphoserine + α-ketoglutarate","3. PSPH: 3-phosphoserine + H₂O → L-serine + Pᵢ"],note:"Diverts glycolytic 3-phosphoglycerate into serine, linking carbohydrate catabolism to amino acid and one-carbon metabolism."});
R("ser","glycine","SHMT","Serine hydroxymethyltransferase","L-Serine + tetrahydrofolate ⇌ glycine + 5,10-methylene-THF + H₂O",cytosol,{group:"amino",pathway:"One-carbon metabolism",rev:true,cofactor:"Pyridoxal phosphate; tetrahydrofolate",output:"mthf",kegg:"hsa00260",mode:"amph"});
R("ser","pyrC","SDS","Serine dehydratase","L-Serine → pyruvate + NH₄⁺",cytosol,{group:"amino",pathway:"Amino acid catabolism",cofactor:"Pyridoxal phosphate",bend:.3,kegg:"hsa00260",mode:"cat",crossType:"carbon"});
R("ser","cys","CBS / CTH","Transsulfuration (2 steps)","L-Serine + L-homocysteine (from methionine) → cystathionine → L-cysteine + α-ketobutyrate + NH₄⁺",cytosol,{group:"amino",pathway:"Sulfur amino acid metabolism",cofactor:"Pyridoxal phosphate (PLP); heme (CBS)",kegg:"hsa00270",mode:"ana",multi:true,steps:["1. CBS (cystathionine β-synthase): L-serine + L-homocysteine → L-cystathionine + H₂O","2. CTH (cystathionine γ-lyase): L-cystathionine + H₂O → L-cysteine + α-ketobutyrate + NH₄⁺"],note:"Hepatic transsulfuration supplies cysteine from serine and methionine-cycle homocysteine."});
R("cys","gsh","GCL / GSS","Glutathione synthesis (2 steps)","L-Glutamate + L-cysteine + glycine + 2 ATP → glutathione (GSH) + 2 ADP + 2 Pᵢ",cytosol,{group:"amino",pathway:"Antioxidant defense",cofactor:"Mg²⁺",input:"glycine",kegg:"hsa00480",mode:"ana",links:["gluC"],multi:true,steps:["1. GCLC/GCLM (glutamate–cysteine ligase): L-glutamate + L-cysteine + ATP → γ-glutamylcysteine + ADP + Pᵢ","2. GSS (glutathione synthetase): γ-glutamylcysteine + glycine + ATP → glutathione (GSH) + ADP + Pᵢ"],note:"GCL and GSS each use one ATP to synthesize GSH. NADPH is used in a separate recycling reaction catalyzed by glutathione reductase (GSR). GSSG + NADPH + H⁺ → 2 GSH + NADP⁺."});

R("acoaC","mcoa","ACACA","Acetyl-CoA carboxylase","Acetyl-CoA + HCO₃⁻ + ATP → malonyl-CoA + ADP + Pᵢ + H⁺",cytosol,{group:"lipid",pathway:"Fatty acid synthesis",cofactor:"Biotin (covalently linked); Mg²⁺",kegg:"hsa00061",mode:"ana",note:"Committed, rate-limiting step of fatty acid synthesis; polymerises into active filaments in the presence of citrate."});
// One mammalian type I synthase, with separate reactions for loading,
// the four transformations of a turn, acyl transfer and chain release.
function fasStep(from,to,domain,name,eq,readout,note,extra={}) {
  R(from,to,"FASN·"+domain,"Fatty acid synthase · "+name,eq,cytosol,{
    group:"lipid",pathway:"Fatty acid synthesis",mode:"ana",kegg:"hsa00061",
    textbook:"Chapter 21 · Fatty acid biosynthesis",proteinKey:"FASN",
    regulationKey:"FASN·KS",labelSide:domain==="DH"?1:domain==="Transfer"?-1:0,
    labelLift:domain==="KS"?-15:["MAT-M","KR"].includes(domain)?15:undefined,
    cofactor:"4′-Phosphopantetheine on ACP",readout,note,...extra
  });
}
fasStep("acoaC","fasAcyl","MAT-A","Acetyl loading",
  "Acetyl-CoA + ACP–SH → acetyl-ACP + CoA–SH",
  "Acetyl-CoA → acetyl-ACP (C₂)",
  "The malonyl/acetyltransferase (MAT) loads the two-carbon primer once. The same domain later loads malonyl groups.");
fasStep("fasAcyl","fasKS","Transfer","Acyl transfer to KS",
  "Acyl-ACP + KS–SH → acyl-KS + ACP–SH",
  "Acyl-ACP → acyl-KS",
  "Transfer to the active-site cysteine frees the ACP arm for malonyl loading. The first transfer uses acetyl-ACP. Later transfers use C₄ through C₁₄ chains.",{catalytic:"KS active-site cysteine"});
fasStep("mcoa","fasMal","MAT-M","Malonyl loading",
  "Malonyl-CoA + ACP–SH → malonyl-ACP + CoA–SH",
  "Malonyl-CoA → malonyl-ACP",
  "Each turn requires one malonyl group. MAT loads it onto the free ACP arm after transfer of the growing chain to KS.");
fasStep("fasMal","fasKeto","KS","Condensation",
  "Acyl-KS + malonyl-ACP → β-ketoacyl-ACP + CO₂ + KS–SH",
  "Acyl-KS + malonyl-ACP → β-ketoacyl-ACP + CO₂",
  "Step 1 of 4. Loss of CO₂ drives C–C bond formation. An acetyl primer gives acetoacetyl-ACP in the first turn.",{input:"fasKS",catalytic:"KS active-site cysteine"});
fasStep("fasKeto","fasHydroxy","KR","β-Ketoacyl-ACP reduction",
  "β-Ketoacyl-ACP + NADPH + H⁺ → D-β-hydroxyacyl-ACP + NADP⁺",
  "β-Ketoacyl-ACP + NADPH + H⁺ → D-β-hydroxyacyl-ACP + NADP⁺",
  "Step 2 of 4. The first NADPH reduces the β-keto group to a D-β-hydroxyl group.",{cofactor:"NADPH",links:["nadph"],crossType:"redox"});
fasStep("fasHydroxy","fasEnoyl","DH","Dehydration",
  "D-β-Hydroxyacyl-ACP → trans-Δ²-enoyl-ACP + H₂O",
  "D-β-Hydroxyacyl-ACP → trans-Δ²-enoyl-ACP + H₂O",
  "Step 3 of 4. Dehydration creates a trans double bond between C2 and C3.");
fasStep("fasEnoyl","fasAcyl","ER","Enoyl-ACP reduction",
  "trans-Δ²-Enoyl-ACP + NADPH + H⁺ → acyl-ACP + NADP⁺",
  "Enoyl-ACP + NADPH + H⁺ → acyl-ACP + NADP⁺",
  "Step 4 of 4. A second NADPH reduces the double bond. The saturated chain is now two carbons longer. Below C₁₆, it returns to KS for another turn.",{cofactor:"NADPH",links:["nadph"],crossType:"redox"});
fasStep("fasAcyl","pal","TE","Palmitate release",
  "Palmitoyl-ACP + H₂O → palmitate + ACP–SH",
  "After 7 turns · palmitoyl-ACP (C₁₆) → palmitate",
  "The thioesterase hydrolyzes palmitoyl-ACP after seven turns. FASN uses one acetyl-CoA, seven malonyl-CoA and fourteen NADPH. Making the seven malonyl-CoA requires seven additional acetyl-CoA and seven ATP at ACC.");
R("pal","palCoA","ACSL1","Long-chain acyl-CoA synthetase","Palmitate + ATP + CoA-SH → palmitoyl-CoA + AMP + PPᵢ",cytosol,{group:"lipid",pathway:"Fatty acid activation",cofactor:"Mg²⁺",kegg:"hsa00071",mode:"amph",note:"Acts on the cytosolic face of the ER and outer mitochondrial membrane; hydrolysis of PPᵢ drives activation forward."});
R("palCoA","palCarn","CPT1","Carnitine palmitoyltransferase 1","Palmitoyl-CoA + carnitine → palmitoylcarnitine + CoA-SH",outerMem,{group:"lipid",pathway:"Carnitine shuttle",site:[19.7,7.15],kegg:"hsa00071",mode:"cat",note:"Rate-limiting gatekeeper of mitochondrial fatty acid oxidation; inhibited by malonyl-CoA."});
R("palCarn","palCarnM","CACT","Carnitine–acylcarnitine translocase","Palmitoylcarnitine (IMS) + carnitine (matrix) ⇌ palmitoylcarnitine (matrix) + carnitine (IMS)",membrane,{group:"lipid",pathway:"Carnitine shuttle",transport:true,rev:true,kegg:"hsa00071",mode:"cat"});
R("palCarnM","facoaM","CPT2","Carnitine palmitoyltransferase 2","Palmitoylcarnitine (C₁₆) + CoA-SH → palmitoyl-CoA (enters as Cₙ) + carnitine",membrane,{group:"lipid",pathway:"Carnitine shuttle",kegg:"hsa00071",mode:"cat",note:"Located on the matrix face of the inner membrane; regenerates long-chain acyl-CoA inside the matrix to start the β-oxidation spiral."});
R("facoaM","enoyl","ACADVL","Very-long-chain acyl-CoA dehydrogenase","Acyl-CoA (Cₙ) + FAD → trans-Δ²-enoyl-CoA (Cₙ) + FADH₂",membrane,{group:"lipid",pathway:"β-Oxidation",cofactor:"Bound FAD (transfers electrons via ETF and ETF-QO to ubiquinone)",kegg:"hsa00071",mode:"cat",links:["qh2"],crossType:"redox",note:"Feeds electrons directly to the ubiquinone pool via electron-transferring flavoprotein (ETF) and ETF-QO."});
R("enoyl","hacoa","HADHA (ECH)","Enoyl-CoA hydratase (trifunctional protein)","trans-Δ²-Enoyl-CoA (Cₙ) + H₂O ⇌ L-3-hydroxyacyl-CoA (Cₙ)",matrix,{labelSide:-1,group:"lipid",pathway:"β-Oxidation",rev:true,kegg:"hsa00071",mode:"cat"});
R("hacoa","kacoa","HADHA (HAD)","L-3-Hydroxyacyl-CoA dehydrogenase","L-3-Hydroxyacyl-CoA (Cₙ) + NAD⁺ ⇌ 3-ketoacyl-CoA (Cₙ) + NADH + H⁺",matrix,{group:"lipid",pathway:"β-Oxidation",rev:true,cofactor:"NAD⁺",kegg:"hsa00071",mode:"cat",links:["nadhM"],crossType:"redox"});
R("kacoa","acoaB","HADHB","3-Ketoacyl-CoA thiolase","3-Ketoacyl-CoA (Cₙ) + CoA-SH → acetyl-CoA + acyl-CoA (Cₙ₋₂)",matrix,{group:"lipid",pathway:"β-Oxidation",output:"facoaShort",cofactor:"CoA-SH",catalytic:"Active-site cysteine forms an acyl-enzyme intermediate",kegg:"hsa00071",mode:"cat",note:"Cleaves two carbons as acetyl-CoA and releases the shortened acyl-CoA (Cₙ₋₂); palmitoyl-CoA (C₁₆) completes 7 spirals to yield 8 acetyl-CoA, 7 FADH₂ and 7 NADH."});
R("facoaShort","facoaM","β-Ox cycle","Next round of β-oxidation","Acyl-CoA (Cₙ₋₂) enters the next round unchanged",matrix,{group:"lipid",pathway:"β-Oxidation",multi:true,kegg:"hsa00071",mode:"cat",readout:"The shorter chain becomes the next substrate",
  note:"This loop resets the chain-length index. No carbon is added. As the chain shortens, other acyl-CoA dehydrogenases and soluble matrix enzymes take over from VLCAD and the trifunctional protein.",
  steps:["Palmitoyl-CoA: C₁₆ → C₁₄ → C₁₂ → C₁₀ → C₈ → C₆ → C₄ → two final acetyl-CoA. Seven rounds yield eight acetyl-CoA in total."]});
R("acoaB","aacoaM","ACAT1","Acetoacetyl-CoA thiolase","2 Acetyl-CoA ⇌ acetoacetyl-CoA + CoA-SH",matrix,{group:"lipid",pathway:"Ketogenesis",rev:true,kegg:"hsa00072",mode:"amph"});
R("aacoaM","hmgM","HMGCS2","Mitochondrial HMG-CoA synthase","Acetoacetyl-CoA + acetyl-CoA + H₂O → HMG-CoA + CoA-SH",matrix,{group:"lipid",pathway:"Ketogenesis",kegg:"hsa00072",mode:"amph",note:"Rate-limiting step of hepatic ketogenesis. Distinct from cytosolic HMGCS1 used for cholesterol synthesis."});
R("hmgM","acac","HMGCL","HMG-CoA lyase","HMG-CoA → acetoacetate + acetyl-CoA",matrix,{group:"lipid",pathway:"Ketogenesis",kegg:"hsa00072",mode:"amph",output:"acoaB"});
R("acac","bhb","BDH1","3-Hydroxybutyrate dehydrogenase","Acetoacetate + NADH + H⁺ ⇌ D-3-hydroxybutyrate + NAD⁺",matrix,{group:"lipid",pathway:"Ketogenesis",rev:true,cofactor:"NAD⁺/NADH",kegg:"hsa00072",mode:"amph"});
R("glyc","g3p","GK","Glycerol kinase","Glycerol + ATP → sn-glycerol 3-phosphate + ADP + H⁺",cytosol,{group:"lipid",pathway:"Glycerol entry",cofactor:"Mg²⁺",kegg:"hsa00561",mode:"amph",note:"Liver glycerol kinase salvages blood glycerol from adipose lipolysis into glycerol 3-P for gluconeogenesis (via DHAP) or TAG synthesis."});
R("dhap","g3p","GPD1","Glycerol-3-phosphate dehydrogenase","Dihydroxyacetone phosphate + NADH + H⁺ ⇌ glycerol 3-phosphate + NAD⁺",cytosol,{group:"lipid",pathway:"Triacylglycerol / gluconeogenesis link",rev:true,cofactor:"NAD⁺/NADH",kegg:"hsa00564",mode:"amph",crossType:"carbon",note:"Reversible link: supplies the glycerol backbone for lipids when fed, and channels adipose glycerol into gluconeogenesis when fasting."});
R("g3p","lpa","GPAM","Glycerol-3-phosphate acyltransferase","Glycerol 3-phosphate + palmitoyl-CoA → lysophosphatidate + CoA-SH",erMem,{group:"lipid",pathway:"Triacylglycerol synthesis",kegg:"hsa00561",mode:"ana",links:["palCoA"]});
R("lpa","pa","AGPAT","1-Acylglycerol-3-phosphate acyltransferase","Lysophosphatidate + acyl-CoA → phosphatidate + CoA-SH",erMem,{group:"lipid",pathway:"Triacylglycerol synthesis",kegg:"hsa00561",mode:"ana"});
R("pa","dag","LPIN1","Phosphatidate phosphatase (lipin)","Phosphatidate + H₂O → diacylglycerol + Pᵢ",erMem,{group:"lipid",pathway:"Triacylglycerol synthesis",cofactor:"Mg²⁺",kegg:"hsa00561",mode:"ana"});
R("dag","tag","DGAT","Diacylglycerol acyltransferase","Diacylglycerol + palmitoyl-CoA → triacylglycerol + CoA-SH",erMem,{group:"lipid",pathway:"Triacylglycerol synthesis",input:"palCoA",kegg:"hsa00561",mode:"ana"});
R("dag","pchol","CHPT1","Cholinephosphotransferase (Kennedy pathway)","Diacylglycerol + CDP-choline → phosphatidylcholine + CMP",erMem,{group:"lipid",pathway:"Glycerophospholipid synthesis",cofactor:"Mg²⁺",kegg:"hsa00564",mode:"ana",links:["ctp"],crossType:"energy",note:"CTP activates phosphocholine to CDP-choline, linking pyrimidine nucleotides to membrane and VLDL phospholipid biosynthesis."});
R("tag","pal","ATGL","Triacylglycerol lipolysis (3 steps)","Triacylglycerol + 3 H₂O → glycerol + 3 fatty acids",cytosol,{group:"lipid",pathway:"Lipolysis",kegg:"hsa00561",mode:"cat",multi:true,steps:["1. ATGL (PNPLA2): triacylglycerol → diacylglycerol + fatty acid","2. HSL (LIPE): diacylglycerol → monoacylglycerol + fatty acid","3. MGLL: monoacylglycerol → glycerol + fatty acid"],note:"Mobilises stored triacylglycerol into free fatty acids; strongest hormonal control occurs in adipose tissue."});
R("acoaC","hmgC","HMGCS1","Cytosolic HMG-CoA synthesis (2 steps)","3 Acetyl-CoA + H₂O → HMG-CoA + 2 CoA-SH + H⁺",cytosol,{group:"lipid",pathway:"Cholesterol synthesis",kegg:"hsa00900",mode:"ana",multi:true,steps:["1. ACAT2 (cytosolic thiolase): 2 acetyl-CoA ⇌ acetoacetyl-CoA + CoA-SH","2. HMGCS1: acetoacetyl-CoA + acetyl-CoA + H₂O → HMG-CoA + CoA-SH"],note:"Cytosolic acetyl-CoA exported via citrate (ACLY) feeds sterol synthesis as well as lipogenesis."});
R("hmgC","mev","HMGCR","HMG-CoA reductase","HMG-CoA + 2 NADPH + 2 H⁺ → mevalonate + 2 NADP⁺ + CoA-SH",erMem,{group:"lipid",pathway:"Cholesterol synthesis",cofactor:"NADPH",kegg:"hsa00900",mode:"ana",links:["nadph"],crossType:"redox",note:"Committed, rate-limiting step of cholesterol synthesis and the molecular target of statins."});
R("mev","ipp","MVK","Mevalonate → isopentenyl-PP (3 steps)","Mevalonate + 3 ATP → isopentenyl pyrophosphate + CO₂ + 3 ADP + Pᵢ",cytosol,{group:"lipid",pathway:"Cholesterol synthesis",cofactor:"Mg²⁺",kegg:"hsa00900",mode:"ana",multi:true,steps:["1. MVK (mevalonate kinase): mevalonate + ATP → 5-phosphomevalonate","2. PMVK: 5-phosphomevalonate + ATP → 5-pyrophosphomevalonate","3. MVD (decarboxylase): 5-pyrophosphomevalonate + ATP → isopentenyl-PP + CO₂ + ADP + Pᵢ"]});
R("ipp","sq","FDFT1","Isoprenoid condensation to squalene (3 steps)","6 Isoprene units + NADPH → squalene",cytosol,{group:"lipid",pathway:"Cholesterol synthesis",cofactor:"Mg²⁺; NADPH",kegg:"hsa00900",mode:"ana",links:["nadph"],crossType:"redox",multi:true,steps:["1. IDI1: isopentenyl-PP ⇌ dimethylallyl-PP","2. FDPS: head-to-tail condensations → geranyl-PP (C₁₀) → farnesyl-PP (C₁₅)","3. FDFT1 (squalene synthase): 2 farnesyl-PP + NADPH → squalene (C₃₀) + 2 PPᵢ + NADP⁺"]});
R("sq","chol","SQLE","Squalene → cholesterol (~19 steps)","Squalene + O₂ + NADPH → lanosterol → cholesterol",erMem,{group:"lipid",pathway:"Cholesterol synthesis",cofactor:"FAD; NADPH; O₂",kegg:"hsa00100",mode:"ana",links:["nadph"],crossType:"redox",multi:true,steps:["1. SQLE (squalene epoxidase): squalene + O₂ + NADPH → 2,3-oxidosqualene","2. LSS (lanosterol synthase): cyclisation to four-ring lanosterol","3. ~17 ER oxidative demethylation, isomerisation & reduction steps (CYP51A1 … DHCR7/DHCR24) → cholesterol"]});
R("chol","bile","CYP7A1","Bile acid synthesis (~14 steps)","Cholesterol + O₂ + NADPH → 7α-hydroxycholesterol → … → cholate / bile salts",erMem,{group:"lipid",pathway:"Bile acid synthesis",cofactor:"Heme (cytochrome P450); NADPH",kegg:"hsa00120",mode:"cat",links:["nadph"],crossType:"redox",multi:true,steps:["1. CYP7A1 (rate-limiting): cholesterol → 7α-hydroxycholesterol","2. Ring modification & side-chain shortening across ER, cytosol, mitochondria & peroxisomes (HSD3B7, CYP8B1, CYP27A1 …)","3. Conjugation to glycine or taurine (BAAT) for bile secretion"],note:"Liver-exclusive, rate-limiting pathway for cholesterol disposal; feedback-inhibited by bile acids via FXR."});
R("chol","chole","SOAT2","Acyl-CoA:cholesterol acyltransferase (ACAT2)","Cholesterol + acyl-CoA → cholesteryl ester + CoA-SH",erMem,{group:"lipid",pathway:"Cholesterol esterification",input:"palCoA",kegg:"hsa00100",mode:"ana",note:"Converts free cholesterol into neutral cholesteryl esters for VLDL assembly and storage."});

R("scoa","alaHeme","ALAS1","5-Aminolevulinate synthase (heme initiation)","Succinyl-CoA + glycine → δ-aminolevulinate + CoA-SH + CO₂ (→ porphobilinogen → heme)",matrix,{group:"amino",pathway:"Heme biosynthesis",cofactor:"Pyridoxal phosphate (PLP)",kegg:"hsa00860",mode:"ana",links:["glycine"],crossType:"carbon",note:"Rate-limiting step of hepatic heme synthesis (for cytochrome P450s and respiratory cytochromes); feedback-repressed by free heme."});
R("ppcoa","scoa","PCC / MUT","Propionyl-CoA → succinyl-CoA (3 steps)","Propionyl-CoA + HCO₃⁻ + ATP → D-methylmalonyl-CoA → L-methylmalonyl-CoA → succinyl-CoA",matrix,{group:"amino",pathway:"Propionyl-CoA catabolism",cofactor:"Biotin (PCC); adenosylcobalamin / vitamin B₁₂ (MUT)",kegg:"hsa00640",mode:"cat",crossType:"carbon",multi:true,steps:["1. PCC (propionyl-CoA carboxylase): propionyl-CoA + HCO₃⁻ + ATP → D-methylmalonyl-CoA","2. MCEE (epimerase): D-methylmalonyl-CoA ⇌ L-methylmalonyl-CoA","3. MUT (methylmalonyl-CoA mutase, B₁₂): L-methylmalonyl-CoA → succinyl-CoA"],note:"Anaplerotic entry refilling TCA cycle intermediates from valine, isoleucine, methionine, threonine, odd-chain fatty acids and thymine."});
const bckaRoute={group:"amino",pathway:"Branched-chain amino acid catabolism",cofactor:"TPP, lipoamide, FAD, NAD⁺ and CoA (BCKDH)",kegg:"hsa00280",mode:"cat",multi:true,
  note:"Transamination occurs mainly outside the liver, including in muscle. This route starts with the resulting branched-chain keto acid in the liver matrix. The equation tracks carbon only."};
R("val","ppcoa","BCKDH·Val","Valine-derived keto acid oxidation","KIV (5C) → propionyl-CoA (3C) + 2 CO₂",matrix,{...bckaRoute,
  steps:["BCKDH oxidatively decarboxylates KIV to isobutyryl-CoA, releasing CO₂.","Oxidation, hydration and hydrolysis lead to 3-hydroxyisobutyrate.","Oxidation to methylmalonate semialdehyde and a second oxidative decarboxylation yield propionyl-CoA."]});
R("ile","ppcoa","BCKDH·Ile","Isoleucine-derived keto acid oxidation","KMV (6C) → propionyl-CoA (3C) + acetyl-CoA (2C) + CO₂",matrix,{...bckaRoute,output:"acoaB",crossType:"carbon",
  steps:["BCKDH oxidatively decarboxylates KMV to 2-methylbutyryl-CoA, releasing CO₂.","Oxidation and hydration lead to 2-methylacetoacetyl-CoA.","Thiolysis yields propionyl-CoA and acetyl-CoA."]});
R("leu","acoaB","BCKDH·Leu","Leucine-derived keto acid oxidation","KIC (6C) + HCO₃⁻ → acetyl-CoA (2C) + acetoacetate (4C) + CO₂",matrix,{...bckaRoute,output:"acac",crossType:"carbon",
  steps:["BCKDH oxidatively decarboxylates KIC to isovaleryl-CoA, releasing CO₂.","Dehydrogenation produces 3-methylcrotonyl-CoA. Biotin-dependent carboxylation adds a carbon from bicarbonate.","Hydration gives HMG-CoA. HMG-CoA lyase releases acetoacetate and acetyl-CoA."]});
R("gluM","akg","GLUD1","Glutamate dehydrogenase","L-Glutamate + NAD⁺ + H₂O ⇌ α-ketoglutarate + NH₄⁺ + NADH + H⁺",matrix,{group:"amino",pathway:"Nitrogen disposal",rev:true,cofactor:"NAD⁺ (or NADP⁺)",output:"nh4M",kegg:"hsa00220",mode:"amph",crossType:"nitrogen",note:"Oxidatively deaminates glutamate to supply NH₄⁺ for the urea cycle and α-ketoglutarate for the TCA cycle."});
R("gluC","proC","ALDH18A1/PYCR1","Proline biosynthesis via mitochondrial P5C","Glutamate → glutamate γ-semialdehyde → P5C → proline",matrix,{group:"amino",pathway:"Amino acid biosynthesis",cofactor:"ATP, NADPH, Mg²⁺ and NAD(P)H",kegg:"hsa00330",mode:"ana",multi:true,
  note:"The endpoints are cytosolic pools. The mitochondrial route shown includes glutamate uptake and proline export. Reducing equivalents are supplied in the matrix.",
  steps:["P5C synthase (ALDH18A1) uses ATP and NADPH to convert glutamate to glutamate γ-semialdehyde, which reversibly cyclizes to P5C.","PYCR1 reduces P5C to proline using NADH or NADPH."]});
R("gluC","glnC","GLUL","Glutamine synthetase","L-Glutamate + NH₄⁺ + ATP → L-glutamine + ADP + Pᵢ",cytosol,{group:"amino",pathway:"Nitrogen carrier",cofactor:"Mg²⁺",kegg:"hsa00250",mode:"ana"});
R("aspC","asnC","ASNS","Asparagine synthetase","L-Aspartate + L-glutamine + ATP + H₂O → L-asparagine + L-glutamate + AMP + PPᵢ",cytosol,{group:"amino",pathway:"Amino acid biosynthesis",cofactor:"Mg²⁺",kegg:"hsa00250",mode:"ana",links:["glnC"]});
R("glnM","gluM","GLS","Glutaminase","L-Glutamine + H₂O → L-glutamate + NH₄⁺",matrix,{group:"amino",pathway:"Nitrogen disposal",output:"nh4M",kegg:"hsa00220",mode:"cat",note:"Mitochondrial glutaminase hydrolyses imported glutamine, supplying both NH₄⁺ (for CPS1) and glutamate (for GLUD1) inside the matrix."});
R("oaaC","aspC","GOT1","Cytosolic aspartate aminotransferase","Oxaloacetate + L-glutamate ⇌ L-aspartate + α-ketoglutarate",cytosol,{group:"amino",pathway:"Transamination / malate–aspartate shuttle",rev:true,cofactor:"Pyridoxal phosphate (PLP)",input:"gluC",output:"akgC",kegg:"hsa00250",mode:"amph",crossType:"nitrogen",note:"Partners with mitochondrial GOT2, MDH1, MDH2, SLC25A11 and Citrin to form the hepatic malate–aspartate NADH shuttle."});
R("nh4M","cpM","CPS1","Carbamoyl-phosphate synthetase 1","NH₄⁺ + HCO₃⁻ + 2 ATP → carbamoyl phosphate + 2 ADP + Pᵢ + 2 H⁺",matrix,{group:"amino",pathway:"Urea cycle",cofactor:"Mg²⁺; requires N-acetylglutamate (allosteric activator); biotin-independent",kegg:"hsa00220",mode:"amph",note:"Rate-limiting step of the urea cycle in the mitochondrial matrix. Distinct from cytosolic CAD (CPS2) in pyrimidine synthesis."});
R("cpM","citM","OTC","Ornithine transcarbamylase","Carbamoyl phosphate + L-ornithine → L-citrulline + Pᵢ",matrix,{group:"amino",pathway:"Urea cycle",input:"ornM",kegg:"hsa00220",mode:"amph"});
R("ornC","ornM","ORNT1·in","Mitochondrial ornithine import (ORNT1)","Ornithine (cytosol) + citrulline (matrix) + H⁺ (matrix) → ornithine (matrix) + citrulline (cytosol) + H⁺ (cytosol)",membrane,{group:"amino",pathway:"Urea cycle",transport:true,bend:-.12,kegg:"hsa00220",mode:"amph",note:"The two ORNT1 arrows show one coupled exchange. A proton travels with citrulline toward the cytosol."});
R("citM","citrC","ORNT1·out","Mitochondrial citrulline export (ORNT1)","Ornithine (cytosol) + citrulline (matrix) + H⁺ (matrix) → ornithine (matrix) + citrulline (cytosol) + H⁺ (cytosol)",membrane,{group:"amino",pathway:"Urea cycle",transport:true,bend:.14,kegg:"hsa00220",mode:"amph",note:"The two ORNT1 arrows show one coupled exchange. A proton travels with citrulline toward the cytosol."});
R("citrC","argsucc","ASS1","Argininosuccinate synthetase","L-Citrulline + L-aspartate + ATP → argininosuccinate + AMP + PPᵢ",cytosol,{group:"amino",pathway:"Urea cycle",cofactor:"Mg²⁺",input:"aspUrea",kegg:"hsa00220",mode:"amph",note:"Aspartate donates the second nitrogen atom of urea; cleavage of ATP to AMP + PPᵢ costs two high-energy phosphate equivalents."});
R("argsucc","arg","ASL","Argininosuccinate lyase","Argininosuccinate → L-arginine + fumarate",cytosol,{group:"amino",pathway:"Urea cycle",output:"fumC",kegg:"hsa00220",mode:"amph"});
R("arg","ornC","ARG1","Arginase 1","L-Arginine + H₂O → L-ornithine + urea",cytosol,{group:"amino",pathway:"Urea cycle",cofactor:"Mn²⁺",output:"urea",kegg:"hsa00220",mode:"amph"});
R("fumM2","malC","FH·c","Cytosolic fumarase","Fumarate + H₂O ⇌ L-malate",cytosol,{group:"amino",pathway:"Urea cycle link",rev:true,kegg:"hsa00020",mode:"amph",crossType:"carbon",note:"Links the urea cycle (aspartate–argininosuccinate shunt) to gluconeogenesis: cytosolic fumarate becomes malate for MDH1 → oxaloacetate → PEP."});
R("gluM","nag","NAGS","N-Acetylglutamate synthase","L-Glutamate + acetyl-CoA → N-acetylglutamate + CoA-SH",matrix,{group:"amino",pathway:"Urea cycle regulation",kegg:"hsa00220",mode:"ana",links:["acoaB"],crossType:"carbon",note:"Stimulated by arginine, coupling urea cycle capacity directly to amino acid catabolic flux."});
R("phe","tyr","PAH","Phenylalanine hydroxylase","L-Phenylalanine + tetrahydrobiopterin + O₂ → L-tyrosine + dihydrobiopterin + H₂O",cytosol,{group:"amino",pathway:"Aromatic amino acid metabolism",cofactor:"Tetrahydrobiopterin (BH₄); Fe²⁺",kegg:"hsa00360",mode:"amph"});
R("tyr","fumC","TAT","Tyrosine catabolism (4 steps)","L-Tyrosine → … → fumarate + acetoacetate",cytosol,{group:"amino",pathway:"Aromatic amino acid metabolism",cofactor:"PLP (TAT); Fe²⁺ and ascorbate (HPD)",kegg:"hsa00350",mode:"cat",crossType:"carbon",multi:true,steps:["1. TAT (tyrosine aminotransferase): L-tyrosine + α-KG ⇌ p-hydroxyphenylpyruvate + glutamate","2. HPD: p-hydroxyphenylpyruvate + O₂ → homogentisate + CO₂","3. HGD & GSTZ1: ring cleavage & isomerisation → fumarylacetoacetate","4. FAH (fumarylacetoacetase): → fumarate (glucogenic) + acetoacetate (ketogenic)"],note:"Phenylalanine and tyrosine are both glucogenic (yielding fumarate) and ketogenic (yielding acetoacetate)."});

R("prpp","pra","PPAT","Amidophosphoribosyltransferase","PRPP + L-glutamine + H₂O → 5-phosphoribosylamine + L-glutamate + PPᵢ",cytosol,{group:"nuc",pathway:"De novo purine synthesis",cofactor:"Mg²⁺; [4Fe–4S] cluster",kegg:"hsa00230",mode:"ana",links:["glnC"],crossType:"nitrogen",note:"Committed step of de novo purine biosynthesis; activated by PRPP and feedback-inhibited by IMP, AMP and GMP."});
R("pra","gar","GART (GARS)","GAR synthetase (trifunctional GART)","5-Phosphoribosylamine + glycine + ATP → GAR + ADP + Pᵢ",cytosol,{group:"nuc",pathway:"De novo purine synthesis",cofactor:"Mg²⁺",kegg:"hsa00230",mode:"ana",links:["glycine"],crossType:"nitrogen"});
R("gar","fgar","GART (GART)","GAR transformylase (trifunctional GART)","GAR + N¹⁰-formyl-THF → FGAR + THF",cytosol,{group:"nuc",pathway:"De novo purine synthesis",cofactor:"N¹⁰-Formyltetrahydrofolate",kegg:"hsa00230",mode:"ana",links:["mthf"],crossType:"carbon"});
R("fgar","fgam","PFAS","FGAM synthetase","FGAR + L-glutamine + ATP + H₂O → FGAM + L-glutamate + ADP + Pᵢ",cytosol,{group:"nuc",pathway:"De novo purine synthesis",cofactor:"Mg²⁺",kegg:"hsa00230",mode:"ana",links:["glnC"],crossType:"nitrogen"});
R("fgam","air","GART (AIRS)","AIR synthetase (trifunctional GART)","FGAM + ATP → AIR + ADP + Pᵢ + H₂O",cytosol,{group:"nuc",pathway:"De novo purine synthesis",cofactor:"Mg²⁺",kegg:"hsa00230",mode:"ana"});
R("air","cair","PAICS (AIRC)","AIR carboxylase (PAICS)","AIR + CO₂ → CAIR",cytosol,{group:"nuc",pathway:"De novo purine synthesis",kegg:"hsa00230",mode:"ana"});
R("cair","saicar","PAICS (SAICARS)","SAICAR synthetase (PAICS)","CAIR + L-aspartate + ATP → SAICAR + ADP + Pᵢ",cytosol,{group:"nuc",pathway:"De novo purine synthesis",cofactor:"Mg²⁺",kegg:"hsa00230",mode:"ana",links:["aspC"],crossType:"nitrogen",note:"Aspartate contributes N1 of the purine ring."});
R("saicar","aicar","ADSL","Adenylosuccinate lyase (SAICAR step)","SAICAR → AICAR + fumarate",cytosol,{group:"nuc",pathway:"De novo purine synthesis",kegg:"hsa00230",mode:"ana",links:["fumC"],crossType:"carbon",note:"Releases fumarate, linking purine biosynthesis back to central carbon metabolism."});
R("aicar","faicar","ATIC (AICARFT)","AICAR transformylase (ATIC)","AICAR + N¹⁰-formyl-THF → FAICAR + THF",cytosol,{group:"nuc",pathway:"De novo purine synthesis",cofactor:"N¹⁰-Formyltetrahydrofolate",kegg:"hsa00230",mode:"ana",links:["mthf"],crossType:"carbon"});
R("faicar","imp","ATIC (IMPCH)","IMP cyclohydrolase (ATIC)","FAICAR → IMP + H₂O",cytosol,{group:"nuc",pathway:"De novo purine synthesis",kegg:"hsa00230",mode:"ana"});
R("imp","sampa","ADSS","Adenylosuccinate synthetase","IMP + L-aspartate + GTP → adenylosuccinate + GDP + Pᵢ",cytosol,{group:"nuc",pathway:"AMP synthesis",cofactor:"Mg²⁺",kegg:"hsa00230",mode:"ana",links:["aspC"],crossType:"nitrogen",note:"Requires GTP, ensuring AMP production stays balanced with guanine nucleotides."});
R("sampa","amp","ADSL·A","Adenylosuccinate lyase (AMP branch)","Adenylosuccinate → AMP + fumarate",cytosol,{group:"nuc",pathway:"AMP synthesis",kegg:"hsa00230",mode:"ana",links:["fumC"],crossType:"carbon"});
R("imp","xmp","IMPDH","IMP dehydrogenase","IMP + NAD⁺ + H₂O → XMP + NADH + H⁺",cytosol,{group:"nuc",pathway:"GMP synthesis",cofactor:"NAD⁺; K⁺",kegg:"hsa00230",mode:"ana"});
R("xmp","gmp","GMPS","GMP synthetase","XMP + L-glutamine + ATP + H₂O → GMP + L-glutamate + AMP + PPᵢ",cytosol,{group:"nuc",pathway:"GMP synthesis",cofactor:"Mg²⁺",kegg:"hsa00230",mode:"ana",links:["glnC"],crossType:"nitrogen",note:"Requires ATP, ensuring GMP production stays balanced with adenine nucleotides."});
R("imp","ino","NT5C","5′-Nucleotidase","IMP + H₂O → inosine + Pᵢ",cytosol,{group:"nuc",pathway:"Purine degradation",cofactor:"Mg²⁺",kegg:"hsa00230",mode:"cat"});
R("ino","hyp","PNP","Purine nucleoside phosphorylase","Inosine + Pᵢ → hypoxanthine + ribose 1-phosphate",cytosol,{group:"nuc",pathway:"Purine degradation",kegg:"hsa00230",mode:"cat"});
R("hyp","xan","XDH·1","Xanthine oxidoreductase (hypoxanthine)","Hypoxanthine + NAD⁺ + H₂O → xanthine + NADH + H⁺",cytosol,{group:"nuc",pathway:"Purine degradation",cofactor:"Molybdopterin; FAD; [2Fe–2S]",kegg:"hsa00230",mode:"cat"});
R("xan","ura","XDH·2","Xanthine oxidoreductase (xanthine)","Xanthine + NAD⁺ + H₂O → urate + NADH + H⁺",cytosol,{group:"nuc",pathway:"Purine degradation",cofactor:"Molybdopterin; FAD; [2Fe–2S]",kegg:"hsa00230",mode:"cat"});
R("hyp","imp","HPRT1","Hypoxanthine-guanine phosphoribosyltransferase","Hypoxanthine + PRPP → IMP + PPᵢ",cytosol,{group:"nuc",pathway:"Purine salvage",cofactor:"Mg²⁺",kegg:"hsa00230",mode:"ana",links:["prpp"],note:"Salvage recycles free purine bases at a fraction of the ATP cost of de novo synthesis; deficiency causes Lesch–Nyhan syndrome."});
R("ade","amp","APRT","Adenine phosphoribosyltransferase","Adenine + PRPP → AMP + PPᵢ",cytosol,{group:"nuc",pathway:"Purine salvage",cofactor:"Mg²⁺",kegg:"hsa00230",mode:"ana",links:["prpp"],note:"Salvages free adenine directly into AMP using PRPP."});
R("glnC","cpC","CAD (CPS2)","Carbamoyl-phosphate synthetase 2 (CAD)","L-Glutamine + HCO₃⁻ + 2 ATP + H₂O → carbamoyl phosphate + L-glutamate + 2 ADP + Pᵢ",cytosol,{group:"nuc",pathway:"De novo pyrimidine synthesis",cofactor:"Mg²⁺",kegg:"hsa00240",mode:"ana",crossType:"nitrogen",note:"Cytosolic, glutamine-dependent enzyme domain of trifunctional CAD; feedback-inhibited by UTP and activated by PRPP."});
R("cAsp","dho","CAD (DHOase)","Dihydroorotase (CAD)","N-Carbamoyl-L-aspartate ⇌ L-dihydroorotate + H₂O",cytosol,{group:"nuc",pathway:"De novo pyrimidine synthesis",rev:true,cofactor:"Zn²⁺",kegg:"hsa00240",mode:"ana"});
R("dho","oro","DHODH","Dihydroorotate dehydrogenase","L-Dihydroorotate + ubiquinone → orotate + ubiquinol",membrane,{group:"nuc",pathway:"De novo pyrimidine synthesis",cofactor:"FMN; ubiquinone",output:"qh2",electron:true,kegg:"hsa00240",mode:"ana",crossType:"redox",note:"Located on the IMS face of the inner mitochondrial membrane; feeds electrons to ubiquinone, coupling pyrimidine biosynthesis directly to the respiratory chain."});
R("oro","omp","UMPS (OPRT)","Orotate phosphoribosyltransferase (UMPS)","Orotate + PRPP → orotidine 5′-monophosphate + PPᵢ",cytosol,{group:"nuc",pathway:"De novo pyrimidine synthesis",cofactor:"Mg²⁺",kegg:"hsa00240",mode:"ana",links:["prpp"],crossType:"energy"});
R("omp","ump","UMPS (ODC)","OMP decarboxylase (UMPS)","OMP → UMP + CO₂",cytosol,{group:"nuc",pathway:"De novo pyrimidine synthesis",kegg:"hsa00240",mode:"ana"});
R("ump","udp","CMPK1","UMP–CMP kinase","UMP + ATP → UDP + ADP",cytosol,{group:"nuc",pathway:"Pyrimidine nucleotide interconversion",cofactor:"Mg²⁺",kegg:"hsa00240",mode:"ana"});
R("udp","utp","NME1","Nucleoside diphosphate kinase","UDP + ATP ⇌ UTP + ADP",cytosol,{group:"nuc",pathway:"Pyrimidine nucleotide interconversion",rev:true,cofactor:"Mg²⁺",catalytic:"Active-site phosphohistidine",kegg:"hsa00240",mode:"ana"});
R("utp","ctp","CTPS1","CTP synthetase","UTP + L-glutamine + ATP + H₂O → CTP + L-glutamate + ADP + Pᵢ",cytosol,{group:"nuc",pathway:"Pyrimidine nucleotide interconversion",cofactor:"Mg²⁺; GTP (allosteric activator)",kegg:"hsa00240",mode:"ana",links:["glnC"],crossType:"nitrogen",note:"Feedback-inhibited by CTP."});
R("udp","dump","RRM1/2","Ribonucleotide reductase & dUTPase (3 steps)","UDP → dUDP → dUTP → dUMP",cytosol,{group:"nuc",pathway:"Deoxyribonucleotide synthesis",cofactor:"Thioredoxin; NADPH (ultimate electron donor); di-iron tyrosyl radical",kegg:"hsa00240",mode:"ana",links:["nadph"],crossType:"redox",multi:true,steps:["1. RRM1/RRM2 (ribonucleotide reductase): UDP + thioredoxin(SH)₂ → dUDP + thioredoxin-S₂ (regenerated via NADPH)","2. NME1: dUDP + ATP ⇌ dUTP + ADP","3. DUT (dUTPase): dUTP + H₂O → dUMP + PPᵢ"],note:"NADPH from the pentose phosphate pathway ultimately supplies the reducing equivalents for ribonucleotide reduction."});
R("dump","dtmp","TYMS","Thymidylate synthase","dUMP + 5,10-methylene-THF → dTMP + dihydrofolate",cytosol,{group:"nuc",pathway:"Deoxyribonucleotide synthesis",cofactor:"5,10-Methylene-THF",kegg:"hsa00240",mode:"ana",links:["mthf"],crossType:"carbon",note:"Serine-derived one-carbon units supply the C5 methyl group of dTMP."});
R("dtmp","baba","DPYD / DPYS","Reductive pyrimidine degradation (3 steps)","dTMP → thymine → dihydrothymine → β-aminoisobutyrate (→ methylmalonyl-CoA → succinyl-CoA)",cytosol,{group:"nuc",pathway:"Pyrimidine degradation",cofactor:"NADPH (DPYD)",kegg:"hsa00240",mode:"cat",links:["scoa"],crossType:"carbon",multi:true,steps:["1. DPYD (dihydropyrimidine dehydrogenase): thymine + NADPH → 5,6-dihydrothymine","2. DPYS (dihydropyrimidinase): ring hydrolysis → β-ureidoisobutyrate","3. UPB1: → β-aminoisobutyrate + CO₂ + NH₄⁺ (→ methylmalonyl-CoA → succinyl-CoA)"],note:"Unlike purines (excreted as urate), pyrimidine rings open and degrade to TCA-cycle-compatible intermediates."});

R("nadhM","qh2","Complex I","Complex I (NADH:ubiquinone oxidoreductase)","NADH + Q + 5 H⁺(matrix) → NAD⁺ + QH₂ + 4 H⁺(IMS)",membrane,{group:"energy",pathway:"Electron transport chain",cofactor:"FMN; Fe–S clusters; ubiquinone",site:[1.8,-5.55],electron:true,kegg:"hsa00190",mode:"cat",note:"L-shaped transmembrane complex embedded in the inner membrane; transfers 2 e⁻ from NADH to ubiquinone while pumping 4 H⁺ into the IMS."});
R("qh2","cytcR","Complex III","Complex III (cytochrome bc₁)","QH₂ + 2 cytochrome c (Fe³⁺) + 2 H⁺(matrix) → Q + 2 cytochrome c (Fe²⁺) + 4 H⁺(IMS)",membrane,{group:"energy",pathway:"Electron transport chain",cofactor:"Hemes b_L, b_H, c₁; Rieske [2Fe–2S]",site:[9.8,-5.6],electron:true,kegg:"hsa00190",mode:"cat",note:"Dimeric inner-membrane complex operating the Q cycle; translocates 4 H⁺ equivalents to the IMS per QH₂ oxidised."});
R("cytcR","h2o","Complex IV","Complex IV (cytochrome c oxidase)","4 cytochrome c (Fe²⁺) + O₂ + 8 H⁺(matrix) → 4 cytochrome c (Fe³⁺) + 2 H₂O + 4 H⁺(IMS)",membrane,{group:"energy",pathway:"Electron transport chain",cofactor:"Hemes a and a₃; Cu_A and Cu_B",input:"o2",site:[14.2,-5.6],electron:true,kegg:"hsa00190",mode:"cat",note:"Terminal transmembrane oxidase reducing O₂ to 2 H₂O while pumping 2 H⁺ per 2 e⁻ (4 H⁺ per O₂) into the IMS."});
R("adpM","atpM","ATP synthase","ATP synthase (Complex V · F₀F₁)","3 ADP + 3 Pᵢ + 8 H⁺(IMS) → 3 ATP + 3 H₂O + 8 H⁺(matrix)",membrane,{group:"energy",pathway:"Oxidative phosphorylation",cofactor:"Mg²⁺",input:"hIMS",site:[17.6,-5.45],electron:true,kegg:"hsa00190",mode:"amph",crossType:"energy",note:"One full rotation of mammalian ATP synthase translocates eight protons and forms three ATP in the matrix. Phosphate uptake and ATP/ADP exchange carry additional energetic costs."});
R("atpM","atpC","ANT","Adenine nucleotide translocase & PᵢC","ATP⁴⁻ (matrix) + ADP³⁻ (cytosol) → ATP⁴⁻ (cytosol) + ADP³⁻ (matrix); Pᵢ⁻ + H⁺ co-imported via SLC25A3",membrane,{group:"energy",pathway:"ATP export",transport:true,kegg:"hsa00190",mode:"amph",crossType:"energy",note:"Electrogenic antiporter (SLC25A4/5) driven by Δψ works alongside the H⁺/Pᵢ symporter (PiC / SLC25A3) embedded in the inner membrane."});

// Catabolic / anabolic & cross-link coupling types for legacy reactions
const legacyMode={CS:"cat",ACO2:"cat",IDH3:"cat",OGDH:"cat","SUCLG1/2":"cat","Complex II":"cat",FH:"cat",MDH2:"cat",PDH:"cat",SLC25A1:"ana",ACLY:"ana",GOT2:"amph","Citrin · SLC25A13":"amph",CAD:"ana",
  GCK:"cat",GPI:"amph","PFK-1":"cat",ALDOB:"amph",TPI1:"amph",GAPDH:"amph",PGK1:"amph",PGAM1:"amph",ENO1:"amph",PKLR:"cat",VDAC:"amph","MPC1/2":"amph",PC:"ana","SLC25A11":"ana",MDH1:"ana",PCK1:"ana",FBP1:"ana",SLC37A4:"ana",G6PC1:"ana","Glucose export":"ana"};
const legacyCross={CS:"carbon",PDH:"carbon",PC:"carbon",SLC25A1:"carbon",ACLY:"carbon","SLC25A11":"carbon","Complex II":"redox",GOT2:"nitrogen","Citrin · SLC25A13":"nitrogen",CAD:"nitrogen"};
for(const r of reactions) {
  if(!r.mode) r.mode=legacyMode[r.code]||"amph";
  if(!r.crossType && legacyCross[r.code]) r.crossType=legacyCross[r.code];
}

// ===== Expansion: ChemDraw-style 120° bond-line structures & mechanisms =====
// Uniform bond length L = 36, exact 120° zig-zag steps (dx = L*cos30° = 31.18, dy = L*sin30° = 18).
const BL = 36, BDX = +(BL * Math.sqrt(3) / 2).toFixed(2), BDY = BL / 2;

function zz(name, items, o = {}) {
  const atoms = {}, bonds = [];
  const x0 = o.x0 ?? 28, yBase = o.yBase ?? 84, startUp = !!o.startUp;
  items.forEach((label, i) => {
    const up = (i % 2 === 1) !== startUp;
    const x = +(x0 + i * BDX).toFixed(2), y = +(yBase - (up ? BDY : 0)).toFixed(2);
    atoms["c" + i] = label ? [x, y, label] : [x, y];
    if (i) bonds.push(["c" + (i - 1), "c" + i, (o.dbl || []).includes(i - 1) ? 2 : undefined]);
  });
  for (const [key, value] of Object.entries(o.subs || {})) {
    const i = +key, list = Array.isArray(value[0]) ? value : [value];
    const [x, y] = atoms["c" + i];
    const up = ((i % 2 === 1) !== startUp);
    const dir = up ? -1 : 1;
    if (list.length === 1) {
      const [label, kind] = list[0];
      atoms["s" + i] = [x, +(y + dir * BL).toFixed(2), label];
      bonds.push(["c" + i, "s" + i, kind]);
    } else {
      // Geminal pair at ±28° from vertical (classic ChemDraw sp3 branching)
      list.forEach(([label, kind], k) => {
        const ang = (k === 0 ? -28 : 28) * Math.PI / 180;
        const id = "s" + i + (k ? "b" : "");
        atoms[id] = [+(x + Math.sin(ang) * BL).toFixed(2), +(y + dir * Math.cos(ang) * BL).toFixed(2), label];
        bonds.push(["c" + i, id, kind]);
      });
    }
  }
  return molecule(name, atoms, bonds.map(b => b[2] === undefined ? [b[0], b[1]] : b), o.note || "");
}

// 120° bond-line open-chain sugar builder (exact stereochemistry from Fischer R/L; K = C=O ketone).
// Uses atom IDs a, b, c, d, e, f, g... and bo/co/do/eo so all existing chemistry highlight marks match!
function sugar120(name, leftGroup, rows, rightGroup, note = "120° skeletal bond-line projection with wedge/hash stereochemistry (D series). Sugars also occur in cyclic forms.") {
  const ids = "abcdefghij";
  // Place index 0 (C1) at a PEAK (up) so index 1 (C2) is at a VALLEY (down):
  // At VALLEY (pointing down): Fischer R -> wedge, Fischer L -> hash.
  // At PEAK (pointing up): Fischer R -> hash, Fischer L -> wedge.
  const n = rows.length + 2;
  const x0 = 32, yValley = 84, yPeak = yValley - BDY;
  const atoms = {}, bonds = [];
  for (let i = 0; i < n; i++) {
    const id = ids[i], isPeak = (i % 2 === 0);
    const x = +(x0 + i * BDX).toFixed(2), y = isPeak ? yPeak : yValley;
    if (i === 0) {
      if (leftGroup === "CHO") {
        // Explicit 120° aldehyde C(=O) on C1 peak (implicit H)
        atoms[id] = [x, y];
        atoms.ao = [x, y - BL, "O"];
        bonds.push([id, "ao", 2]);
      } else {
        atoms[id] = [x, y, leftGroup];
      }
    } else if (i === n - 1) {
      atoms[id] = [x, y, rightGroup];
    } else {
      atoms[id] = [x, y];
      const spec = rows[i - 1];
      const dir = isPeak ? -1 : 1;
      if (spec === "K") {
        atoms[id + "o"] = [x, +(y + dir * BL).toFixed(2), "O"];
        bonds.push([id, id + "o", 2]);
      } else {
        const rightInFischer = spec === "R";
        const kind = isPeak ? (rightInFischer ? "hash" : "wedge") : (rightInFischer ? "wedge" : "hash");
        atoms[id + "o"] = [x, +(y + dir * BL).toFixed(2), "OH"];
        bonds.push([id, id + "o", kind]);
      }
    }
    if (i > 0) bonds.push([ids[i - 1], id]);
  }
  return molecule(name, atoms, bonds, note);
}

// Regular 120° Haworth-style pyranose ring for cyclic glucose derivatives (G1P, UDP-glucose, 6-P-gluconolactone, glycogen).
function pyranose(name, c1, c6, o = {}) {
  const cx = 114, cy = 78, r = 34;
  const pt = deg => [+(cx + r * Math.cos(deg * Math.PI / 180)).toFixed(2), +(cy + r * Math.sin(deg * Math.PI / 180)).toFixed(2)];
  const atoms = {
    o5: [...pt(-60), "O"], c1: pt(0), c2: pt(60), c3: pt(120), c4: pt(180), c5: pt(-120),
    c6: [+(cx + r * Math.cos(-120 * Math.PI / 180) - 18).toFixed(2), +(cy + r * Math.sin(-120 * Math.PI / 180) - 31).toFixed(2), c6],
    oh2: [+(cx + (r + 34) * Math.cos(60 * Math.PI / 180)).toFixed(2), +(cy + (r + 34) * Math.sin(60 * Math.PI / 180)).toFixed(2), "OH"],
    oh3: [+(cx + (r + 34) * Math.cos(120 * Math.PI / 180)).toFixed(2), +(cy + (r + 34) * Math.sin(120 * Math.PI / 180)).toFixed(2), "HO"],
    oh4: [+(cx - r - 34).toFixed(2), cy, o.c4 || "HO"]
  };
  const bonds = [["o5", "c1"], ["c1", "c2"], ["c2", "c3"], ["c3", "c4"], ["c4", "c5"], ["c5", "o5"], ["c5", "c6"], ["c2", "oh2"], ["c3", "oh3"], ["c4", "oh4"]];
  if (o.lactone) {
    atoms.c1o = [+(cx + r + 34).toFixed(2), cy, "O"];
    bonds.push(["c1", "c1o", 2]);
  } else {
    atoms.c1s = [+(cx + r + 31.2).toFixed(2), +(cy + 18).toFixed(2), c1];
    bonds.push(["c1", "c1s"]);
  }
  return molecule(name, atoms, bonds, o.note || "Regular hexagonal α-D-glucopyranose projection; ring hydrogens omitted.");
}

// Regular 108° pentagon β-D-ribofuranose 5-phosphate ring (PRPP & de novo purine intermediates).
function furanose(name, c1Label, c5Label, o = {}) {
  const cx = 112, cy = 80, r = 32;
  const pt = deg => [+(cx + r * Math.cos(deg * Math.PI / 180)).toFixed(2), +(cy + r * Math.sin(deg * Math.PI / 180)).toFixed(2)];
  const atoms = {
    o4: [...pt(-90), "O"], c1: pt(-18), c2: pt(54), c3: pt(126), c4: pt(198),
    c5: [+(cx + r * Math.cos(198 * Math.PI / 180) - 24).toFixed(2), +(cy + r * Math.sin(198 * Math.PI / 180) - 27).toFixed(2), c5Label],
    c1s: [+(cx + r * Math.cos(-18 * Math.PI / 180) + 32).toFixed(2), +(cy + r * Math.sin(-18 * Math.PI / 180) - 16).toFixed(2), c1Label],
    oh3: [+(cx + (r + 32) * Math.cos(126 * Math.PI / 180)).toFixed(2), +(cy + (r + 32) * Math.sin(126 * Math.PI / 180)).toFixed(2), "HO"]
  };
  const bonds = [["o4", "c1"], ["c1", "c2"], ["c2", "c3"], ["c3", "c4"], ["c4", "o4"], ["c4", "c5"], ["c1", "c1s"], ["c3", "oh3"]];
  if (!o.deoxy) {
    atoms.oh2 = [+(cx + (r + 32) * Math.cos(54 * Math.PI / 180)).toFixed(2), +(cy + (r + 32) * Math.sin(54 * Math.PI / 180)).toFixed(2), "OH"];
    bonds.push(["c2", "oh2"]);
  }
  return molecule(name, atoms, bonds, o.note || "β-D-Ribofuranose 5-phosphate core.");
}

// Regular 6+5 fused purine ring (exact 120° hexagon fused to exact 108° pentagon, edge L = 34).
function purineRing(name, o = {}) {
  const L = 34, dx = +(L * Math.sqrt(3) / 2).toFixed(2), dy = L / 2;
  const x6 = 88, y6 = 40;
  // Hexagon vertices: c6(top), c5(top-right), c4(bot-right), n3(bot), c2(bot-left), n1(top-left)
  const c5 = [+(x6 + dx).toFixed(2), y6 + dy], c4 = [+(x6 + dx).toFixed(2), y6 + dy + L];
  // Regular pentagon sharing vertical edge c5-c4 (length L):
  const a18 = 18 * Math.PI / 180, a54 = 54 * Math.PI / 180;
  const n7 = [+(c5[0] + L * Math.cos(a18)).toFixed(2), +(c5[1] - L * Math.sin(a18)).toFixed(2)];
  const n9 = [+(c4[0] + L * Math.cos(a18)).toFixed(2), +(c4[1] + L * Math.sin(a18)).toFixed(2)];
  const c8 = [+(n7[0] + L * Math.sin(a54)).toFixed(2), +((c5[1] + c4[1]) / 2).toFixed(2)];
  const atoms = {
    n1: [+(x6 - dx).toFixed(2), y6 + dy, o.n1 || "NH"],
    c2: [+(x6 - dx).toFixed(2), y6 + dy + L],
    n3: [x6, y6 + 2 * L, "N"],
    c4, c5, c6: [x6, y6],
    n7: [...n7, "N"], c8, n9: [...n9, o.n9 || "N"]
  };
  const bonds = [
    ["n1", "c2", o.b12], ["c2", "n3", o.b23], ["n3", "c4", o.b34], ["c4", "c5", 2], ["c5", "c6"], ["c6", "n1"],
    ["c5", "n7"], ["n7", "c8", o.b78 === undefined ? 2 : o.b78], ["c8", "n9"], ["n9", "c4"]
  ].map(b => b[2] === undefined ? [b[0], b[1]] : b);
  if (o.c6) { atoms.s6 = [x6, y6 - L, o.c6[0]]; bonds.push(["c6", "s6", o.c6[1]]); }
  if (o.c2) { atoms.s2 = [+(atoms.c2[0] - dx).toFixed(2), +(atoms.c2[1] + dy).toFixed(2), o.c2[0]]; bonds.push(["c2", "s2", o.c2[1]]); }
  if (o.c8) { atoms.s8 = [+(c8[0] + L).toFixed(2), c8[1], o.c8[0]]; bonds.push(["c8", "s8", o.c8[1]]); }
  if (o.rib) { atoms.rib = [+(n9[0] + dx).toFixed(2), +(n9[1] + dy).toFixed(2), o.rib]; bonds.push(["n9", "rib"]); }
  return molecule(name, atoms, bonds.map(b => b[2] === undefined ? [b[0], b[1]] : b), o.note || "Purine ring system; Rib-5′-P denotes β-D-ribofuranose 5′-phosphate.");
}

// Regular 120° hexagon pyrimidine ring (edge L = 34).
function pyrimidineRing(name, saturated, o = {}) {
  const L = 34, dx = +(L * Math.sqrt(3) / 2).toFixed(2), dy = L / 2;
  const cx = 92, yTop = 34;
  const atoms = {
    c5: [cx, yTop],
    c4: [+(cx + dx).toFixed(2), yTop + dy],
    n3: [+(cx + dx).toFixed(2), yTop + dy + L, o.n3 || "NH"],
    c2: [cx, yTop + 2 * L],
    n1: [+(cx - dx).toFixed(2), yTop + dy + L, o.n1 || "NH"],
    c6: [+(cx - dx).toFixed(2), yTop + dy],
    o2: [cx, yTop + 3 * L, "O"]
  };
  const bonds = [
    ["n1", "c2"], ["c2", "n3"], ["n3", "c4", o.b34], ["c4", "c5"], ["c5", "c6", saturated ? undefined : 2], ["c6", "n1"], ["c2", "o2", 2]
  ].map(b => b[2] === undefined ? [b[0], b[1]] : b);
  atoms.s4 = [+(atoms.c4[0] + dx).toFixed(2), +(atoms.c4[1] - dy).toFixed(2), o.c4 ? o.c4[0] : "O"];
  bonds.push(o.c4 && o.c4[1] === 1 ? ["c4", "s4"] : ["c4", "s4", 2]);
  if (o.c6) { atoms.s6 = [+(atoms.c6[0] - dx).toFixed(2), +(atoms.c6[1] - dy).toFixed(2), o.c6]; bonds.push(["c6", "s6"]); }
  if (o.c5) { atoms.s5 = [cx, yTop - L, o.c5]; bonds.push(["c5", "s5"]); }
  if (o.rib) { atoms.rib = [+(atoms.n1[0] - dx).toFixed(2), +(atoms.n1[1] + dy).toFixed(2), o.rib]; bonds.push(["n1", "rib"]); }
  return molecule(name, atoms, bonds, o.note || (saturated ? "The C5–C6 bond is saturated." : "The C5=C6 double bond is introduced by inner-membrane DHODH."));
}

// Regular 120° benzene ring + 120° alanine side chain for Phe / Tyr.
function aromatic(name, para) {
  const L = 32, dx = +(L * Math.sqrt(3) / 2).toFixed(2), dy = L / 2;
  const cx = 64, y0 = 36;
  const r1 = [+(cx + dx).toFixed(2), y0 + dy], r2 = [+(cx + dx).toFixed(2), y0 + dy + L];
  const a = [+(r2[0] + dx).toFixed(2), +(r2[1] - dy).toFixed(2)];
  const b = [+(a[0] + dx).toFixed(2), +(a[1] + dy).toFixed(2)];
  const cc = [+(b[0] + dx).toFixed(2), +(b[1] - dy).toFixed(2), carboxylate];
  const n = [b[0], +(b[1] + L).toFixed(2), "NH₃⁺"];
  const atoms = {
    r0: [cx, y0], r1, r2, r3: [cx, y0 + 2 * L],
    r4: [+(cx - dx).toFixed(2), y0 + dy + L], r5: [+(cx - dx).toFixed(2), y0 + dy],
    a, b, cc, n
  };
  const bonds = [["r0", "r1", 2], ["r1", "r2"], ["r2", "r3", 2], ["r3", "r4"], ["r4", "r5", 2], ["r5", "r0"], ["r2", "a"], ["a", "b"], ["b", "cc"], ["b", "n", "wedge"]];
  if (para) { atoms.ho = [+(atoms.r5[0] - dx).toFixed(2), +(atoms.r5[1] - dy).toFixed(2), "HO"]; bonds.push(["r5", "ho"]); }
  return molecule(name, atoms, bonds);
}

// Regular 120° nicotinamide redox headgroup of NADH / NADPH.
function nadHead(name, phos) {
  const L = 34, dx = +(L * Math.sqrt(3) / 2).toFixed(2), dy = L / 2;
  const cx = 92, y4 = 38;
  const c5 = [+(cx + dx).toFixed(2), y4 + dy];
  const am = [+(c5[0] + dx).toFixed(2), +(c5[1] - dy).toFixed(2)];
  return molecule(name, {
    c4: [cx, y4], c5, c6: [+(cx + dx).toFixed(2), y4 + dy + L],
    n1: [cx, y4 + 2 * L, "N"], c2: [+(cx - dx).toFixed(2), y4 + dy + L], c3: [+(cx - dx).toFixed(2), y4 + dy],
    am, amo: [am[0], am[1] - L, "O"], amn: [+(am[0] + dx).toFixed(2), +(am[1] + dy).toFixed(2), "NH₂"],
    tail: [cx, y4 + 3 * L, phos ? "Rib–PP–Ado-2′-P" : "Rib–PP–Ado"],
    h4a: [+(cx - 14).toFixed(2), +(y4 - 28).toFixed(2), "H"],
    h4b: [+(cx + 14).toFixed(2), +(y4 - 28).toFixed(2), "H"]
  }, [["n1", "c2"], ["c2", "c3", 2], ["c3", "c4"], ["c4", "c5"], ["c5", "c6", 2], ["c6", "n1"], ["c5", "am"], ["am", "amo", 2], ["am", "amn"], ["n1", "tail"], ["c4", "h4a"], ["c4", "h4b"]],
  "Reduced 1,4-dihydronicotinamide ring showing the two reactive C4 hydrogens (hydride-transfer center); dinucleotide tail abbreviated.");
}

// ---- Upgrade ALL legacy glycolysis / TCA / amino molecules to exact 120° ChemDraw geometry (preserving atom IDs!) ----
const yV = 84, yP = yV - BDY;
Object.assign(molecules, {
  // Glycolysis hexoses & trioses — exact 120° zig-zag with verified (R/S) stereochemistry
  glc: sugar120("D-Glucose", "CHO", ["R", "L", "R", "R"], "CH₂OH"),
  g6p: sugar120("D-Glucose 6-phosphate", "CHO", ["R", "L", "R", "R"], "CH₂OPO₃²⁻"),
  f6p: sugar120("D-Fructose 6-phosphate", "HOCH₂", ["K", "L", "R", "R"], "CH₂OPO₃²⁻"),
  fbp: sugar120("D-Fructose 1,6-bisphosphate", "²⁻O₃POCH₂", ["K", "L", "R", "R"], "CH₂OPO₃²⁻"),
  gap: molecule("D-Glyceraldehyde 3-phosphate", {
    a: [68.8, yP], ao: [68.8, yP - BL, "O"], ah: [37.6, yV, "H"],
    b: [100, yV], o: [100, yV + BL, "OH"],
    c: [131.2, yP, "CH₂OPO₃²⁻"]
  }, [["a", "ao", 2], ["a", "ah"], ["a", "b"], ["b", "c"], ["b", "o", "wedge"]], "120° bond-line structure with (2R) D-configuration."),
  dhap: molecule("Dihydroxyacetone phosphate", {
    a: [37.6, yV, "HOCH₂"], b: [68.8, yP], o: [68.8, yP - BL, "O"], c: [100, yV, "CH₂OPO₃²⁻"]
  }, [["a", "b"], ["b", "c"], ["b", "o", 2]]),
  bpg: molecule("1,3-Bisphosphoglycerate", {
    p: [37.6, yV, "²⁻O₃PO"], a: [68.8, yP], ox: [68.8, yP - BL, "O"],
    b: [100, yV], o: [100, yV + BL, "OH"],
    c: [131.2, yP, "CH₂OPO₃²⁻"]
  }, [["p", "a"], ["a", "ox", 2], ["a", "b"], ["b", "c"], ["b", "o", "wedge"]], "120° bond-line structure with (2R) stereocenter. The C1 acyl phosphate and C3 phosphate ester are distinct."),
  pg3: molecule("3-Phosphoglycerate", {
    a: [68.8, yP, "⁻OOC"], b: [100, yV], o: [100, yV + BL, "OH"], c: [131.2, yP, "CH₂OPO₃²⁻"]
  }, [["a", "b"], ["b", "c"], ["b", "o", "wedge"]], "120° bond-line structure with (2R) configuration."),
  pg2: molecule("2-Phosphoglycerate", {
    a: [68.8, yP, "⁻OOC"], b: [100, yV], o: [100, yV + BL, "OPO₃²⁻"], c: [131.2, yP, "CH₂OH"]
  }, [["a", "b"], ["b", "c"], ["b", "o", "wedge"]], "120° bond-line structure with (2R) configuration."),
  pep: molecule("Phosphoenolpyruvate", {
    a: [68.8, yV, "⁻OOC"], b: [100, yP], p: [100, yP - BL, "OPO₃²⁻"], c: [131.2, yV, "CH₂"]
  }, [["a", "b"], ["b", "c", 2], ["b", "p"]]),

  // TCA & central metabolites normalized to exact 120° (preserving all existing atom IDs)
  oaa: molecule("Oxaloacetate", {a:[37.6,yV,"⁻OOC"],b:[68.8,yP],c:[100,yV],d:[131.2,yP,carboxylate],o:[68.8,yP-BL,"O"]}, [["a","b"],["b","c"],["c","d"],["b","o",2]]),
  citrate: molecule("Citrate", {a:[28,yV,"⁻OOC"],b:[59.2,yP],c:[90.4,yV],d:[121.6,yP],e:[152.8,yV,carboxylate],f:[72,yV+32,"⁻OOC"],o:[109,yV+32,"OH"]}, [["a","b"],["b","c"],["c","d"],["d","e"],["c","f"],["c","o"]]),
  iso: molecule("D-threo-Isocitrate", {a:[28,yV,"⁻OOC"],b:[59.2,yP],c:[90.4,yV],d:[121.6,yP],e:[152.8,yV,carboxylate],f:[90.4,yV+BL,carboxylate],o:[59.2,yP-BL,"OH"]}, [["a","b"],["b","c"],["c","d"],["d","e"],["c","f","hash"],["b","o","hash"]], "D-threo stereochemistry (2R,3S)."),
  akg: molecule("α-Ketoglutarate", {a:[28,yV,"⁻OOC"],b:[59.2,yP],c:[90.4,yV],d:[121.6,yP],e:[152.8,yV,carboxylate],o:[59.2,yP-BL,"O"]}, [["a","b"],["b","c"],["c","d"],["d","e"],["b","o",2]]),
  scoa: molecule("Succinyl-CoA", {a:[28,yV,"CoA–S"],b:[59.2,yP],c:[90.4,yV],d:[121.6,yP],e:[152.8,yV,carboxylate],o:[59.2,yP-BL,"O"]}, [["a","b"],["b","c"],["c","d"],["d","e"],["b","o",2]], "CoA abbreviates coenzyme A. The reactive thioester is drawn in full."),
  succ: molecule("Succinate", {a:[37.6,yV,"⁻OOC"],b:[68.8,yP],c:[100,yV],d:[131.2,yP,carboxylate]}, [["a","b"],["b","c"],["c","d"]]),
  fum: molecule("Fumarate", {a:[37.6,yP,"⁻OOC"],b:[68.8,yV],c:[100,yP],d:[131.2,yV,carboxylate]}, [["a","b"],["b","c",2],["c","d"]], "trans (E) dicarboxylate."),
  mal: molecule("L-Malate", {a:[37.6,yV,"⁻OOC"],b:[68.8,yP],c:[100,yV],d:[131.2,yP,carboxylate],o:[68.8,yP-BL,"OH"]}, [["a","b"],["b","c"],["c","d"],["b","o","wedge"]], "The solid wedge shows the (2S) stereocenter."),
  pyr: molecule("Pyruvate", {a:[68.8,yV,"⁻OOC"],b:[100,yP],c:[131.2,yV,"CH₃"],o:[100,yP-BL,"O"]}, [["a","b"],["b","c"],["b","o",2]]),
  acoa: molecule("Acetyl-CoA", {a:[68.8,yV,"H₃C"],b:[100,yP],c:[131.2,yV,"S–CoA"],o:[100,yP-BL,"O"]}, [["a","b"],["b","c"],["b","o",2]], "CoA abbreviates coenzyme A. The reactive thioester is drawn in full."),
  asp: molecule("L-Aspartate", {a:[37.6,yV,"⁻OOC"],b:[68.8,yP],c:[100,yV],d:[131.2,yP,carboxylate],n:[68.8,yP-BL,"NH₃⁺"]}, [["a","b"],["b","c"],["c","d"],["b","n","wedge"]], "The solid wedge shows the (2S) stereocenter."),
  glu: molecule("L-Glutamate", {a:[28,yV,"⁻OOC"],b:[59.2,yP],c:[90.4,yV],d:[121.6,yP],e:[152.8,yV,carboxylate],n:[59.2,yP-BL,"NH₃⁺"]}, [["a","b"],["b","c"],["c","d"],["d","e"],["b","n","wedge"]]),
  carbp: molecule("Carbamoyl phosphate", {n:[68.8,yV,"H₂N"],c:[100,yP],o:[100,yP-BL,"O"],p:[131.2,yV,"OPO₃²⁻"]}, [["n","c"],["c","o",2],["c","p"]]),

  // Cyclic sugars, PPP pentoses/heptoses & lactate — exact 120°
  g1p: pyranose("α-D-Glucose 1-phosphate", "OPO₃²⁻", "CH₂OH"),
  udpg: pyranose("UDP-glucose", "O–PP–Uridine", "CH₂OH", {note: "Activated glucose donor: α-D-glucopyranose linked at C1 to UDP."}),
  glycogen: pyranose("Glycogen (α-1,4 repeat unit)", "O–[Glc]ₙ", "CH₂OH", {c4: "[Glc]ₘ–O", note: "Branched polymer of α-1,4-linked D-glucose with α-1,6 branch points every 8–12 residues."}),
  pgl: pyranose("6-Phosphoglucono-δ-lactone", "", "CH₂OPO₃²⁻", {lactone: true, note: "Intramolecular C1–O5 ester (lactone) formed by G6PD oxidation of glucose 6-phosphate."}),
  r5p: sugar120("D-Ribose 5-phosphate", "CHO", ["R", "R", "R"], "CH₂OPO₃²⁻"),
  ru5p: sugar120("D-Ribulose 5-phosphate", "HOCH₂", ["K", "R", "R"], "CH₂OPO₃²⁻"),
  xu5p: sugar120("D-Xylulose 5-phosphate", "HOCH₂", ["K", "L", "R"], "CH₂OPO₃²⁻"),
  e4p: sugar120("D-Erythrose 4-phosphate", "CHO", ["R", "R"], "CH₂OPO₃²⁻"),
  s7p: sugar120("D-Sedoheptulose 7-phosphate", "HOCH₂", ["K", "L", "R", "R", "R"], "CH₂OPO₃²⁻"),
  pg6: sugar120("6-Phosphogluconate", "⁻OOC", ["R", "L", "R", "R"], "CH₂OPO₃²⁻", "120° skeletal structure of the hydrolysed aldonic acid."),
  gal: sugar120("D-Galactose", "CHO", ["R", "L", "L", "R"], "CH₂OH"),
  fru: sugar120("D-Fructose", "HOCH₂", ["K", "L", "R", "R"], "CH₂OH"),
  f1p: sugar120("D-Fructose 1-phosphate", "²⁻O₃POCH₂", ["K", "L", "R", "R"], "CH₂OH"),
  glyc: zz("Glycerol", ["HO", "", "", "", "OH"], {subs: {2: ["OH"]}}),
  pchol: zz("Phosphatidylcholine", ["RCO₂", "", "OPO₂⁻–O–Choline"], {subs: {1: ["O₂CR"]}, note: "Major hepatocyte membrane and VLDL glycerophospholipid."}),
  bile: molecule("Cholate (bile acid)", {
    a1:[38,64],a2:[64,79],a3:[64,109],a4:[38,124],a5:[12,109],a6:[12,79],oh3:[-14,124,"HO"],
    b1:[90,124],b2:[116,109],b3:[116,79],b4:[90,64],oh7:[90,152,"OH"],
    c1:[116,49],c2:[142,34],c3:[168,49],c4:[168,79],c5:[142,94],oh12:[142,8,"OH"],
    d1:[197,40],d2:[214,64],d3:[197,88],tail:[232,28,"C₄H₈COO⁻"]
  }, [
    ["a1","a2"],["a2","a3"],["a3","a4"],["a4","a5"],["a5","a6"],["a6","a1"],["a5","oh3"],
    ["a3","b1"],["b1","b2"],["b2","b3"],["b3","b4"],["b4","a2"],["b1","oh7"],
    ["b3","c1"],["c1","c2"],["c2","c3"],["c3","c4"],["c4","c5"],["c5","b2"],["c2","oh12"],
    ["c3","d1"],["d1","d2"],["d2","d3"],["d3","c4"],["d1","tail"]
  ], "Primary liver bile acid bearing 3α, 7α, 12α hydroxyls and a shortened carboxylate side chain."),
  chole: molecule("Cholesteryl ester", {
    a1:[38,64],a2:[64,79],a3:[64,109],a4:[38,124],a5:[12,109],a6:[12,79],est:[-18,124,"RCO₂"],
    b1:[90,124],b2:[116,109],b3:[116,79],b4:[90,64],
    c1:[116,49],c2:[142,34],c3:[168,49],c4:[168,79],c5:[142,94],
    d1:[197,40],d2:[214,64],d3:[197,88],tail:[226,24,"C₈H₁₇"]
  }, [
    ["a1","a2"],["a2","a3"],["a3","a4"],["a4","a5"],["a5","a6"],["a6","a1"],["a5","est"],
    ["a3","b1",2],["b1","b2"],["b2","b3"],["b3","b4"],["b4","a2"],
    ["b3","c1"],["c1","c2"],["c2","c3"],["c3","c4"],["c4","c5"],["c5","b2"],
    ["c3","d1"],["d1","d2"],["d2","d3"],["d3","c4"],["d1","tail"]
  ], "3β-Fatty acyl ester of cholesterol assembled for hepatic VLDL export."),
  cys: zz("L-Cysteine", ["HS", "", "", carboxylate], {subs: {2: ["NH₃⁺", "wedge"]}}),
  gsh: zz("Glutathione (GSH)", ["γ-Glu–NH", "", "CO–Gly"], {subs: {1: ["CH₂SH", "wedge"]}, note: "Tripeptide γ-Glu–Cys–Gly; the cysteine thiol mediates antioxidant redox cycles."}),
  alaHeme: zz("δ-Aminolevulinate", ["H₃N⁺", "", "", "", "", carboxylate], {subs: {2: ["O", 2]}}),
  pro: molecule("L-Proline", {n:[64,96,"NH₂⁺"],c2:[100,96],c3:[112,62],c4:[82,42],c5:[52,62],coo:[134,114,carboxylate]}, [["n","c2"],["c2","c3"],["c3","c4"],["c4","c5"],["c5","n"],["c2","coo","wedge"]]),
  asn: zz("L-Asparagine", ["H₂N", "", "", "", carboxylate], {subs: {1: ["O", 2], 3: ["NH₃⁺", "hash"]}}),
  ade: purineRing("Adenine", {n1: "N", b12: 2, b34: 2, c6: ["NH₂", 1], n9: "NH"}),
  baba: zz("β-Aminoisobutyrate", ["H₃N⁺", "", "", carboxylate], {subs: {2: ["CH₃", "hash"]}}),
  lac: zz("L-Lactate", ["H₃C", "", carboxylate], {subs: {1: ["OH", "hash"]}}),

  // Amino acids & urea cycle — exact 120°
  ala: zz("L-Alanine", ["H₃C", "", carboxylate], {subs: {1: ["NH₃⁺", "hash"]}}),
  ser: zz("L-Serine", ["HO", "", "", carboxylate], {subs: {2: ["NH₃⁺", "wedge"]}}),
  gly: zz("Glycine", ["H₃N⁺", "", carboxylate]),
  gln: zz("L-Glutamine", ["H₂N", "", "", "", "", carboxylate], {subs: {1: ["O", 2], 4: ["NH₃⁺", "wedge"]}}),
  orn: zz("L-Ornithine", ["H₃N⁺", "", "", "", "", carboxylate], {subs: {4: ["NH₃⁺", "wedge"]}}),
  cit: zz("L-Citrulline", ["H₂N", "", "NH", "", "", "", "", carboxylate], {subs: {1: ["O", 2], 6: ["NH₃⁺", "wedge"]}}),
  arg: zz("L-Arginine", ["H₂N", "", "NH", "", "", "", "", carboxylate], {subs: {1: ["NH₂⁺", 2], 6: ["NH₃⁺", "wedge"]}}),
  argsucc: zz("Argininosuccinate", ["Orn–NH", "", "NH", "Asp"], {subs: {1: ["NH₂⁺", 2]}, note: "Condensed view showing the guanidino junction between the ornithine and aspartate carbon skeletons; ASL cleaves the C–N bond to release fumarate and L-arginine."}),
  nag: zz("N-Acetyl-L-glutamate", ["H₃C", "", "NH", "", "", "", "", carboxylate], {subs: {1: ["O", 2], 3: [carboxylate, "wedge"]}, note: "Obligate allosteric activator of mitochondrial CPS1."}),
  mthf: molecule("5,10-Methylene-THF", {n5:[74,52,"N5"],ch2:[108,30,"CH₂"],n10:[142,52,"N10"],c6:[74,90,"Pterin"],c9:[142,90,"pABA–Glu"]}, [["n5","ch2"],["ch2","n10"],["n5","c6"],["n10","c9"],["c6","c9"]], "Reactive imidazolidine bridge carrying the one-carbon methylene group between N5 and N10 of tetrahydrofolate."),
  urea: zz("Urea", ["H₂N", "", "NH₂"], {subs: {1: ["O", 2]}}),
  nh4: molecule("Ammonium", {n:[103,65,"NH₄⁺"]}, []),
  val: zz("L-Valine", ["H₃C", "", "", carboxylate], {subs: {1: ["CH₃"], 2: ["NH₃⁺", "wedge"]}}),
  ile: zz("L-Isoleucine", ["H₃C", "", "", "", carboxylate], {subs: {2: ["CH₃", "wedge"], 3: ["NH₃⁺", "hash"]}}),
  leu: zz("L-Leucine", ["H₃C", "", "", "", carboxylate], {subs: {1: ["CH₃"], 3: ["NH₃⁺", "hash"]}}),
  phe: aromatic("L-Phenylalanine", false), tyr: aromatic("L-Tyrosine", true),

  // Lipids & sterols — exact 120°
  ppcoa: zz("Propionyl-CoA", ["H₃C", "", "", "S–CoA"], {subs: {2: ["O", 2]}, note: "CoA abbreviates coenzyme A."}),
  fasAcyl: zz("Acyl-ACP",["R","","S–ACP"],{subs:{1:["O",2]},note:"R is CH₃ for the acetyl primer and grows by two carbons per turn. The sulfur belongs to the ACP phosphopantetheine arm."}),
  fasKS: zz("Acyl-KS",["R","","S–KS"],{subs:{1:["O",2]},note:"The acyl group is attached to the active-site cysteine of the ketoacyl synthase domain."}),
  fasPrimer: zz("Acetyl-ACP",["H₃C","","S–ACP"],{subs:{1:["O",2]}}),
  // Use the same R group on both sides of each elongation step.
  fasKeto: zz("β-Ketoacyl-ACP",["R","","","","S–ACP"],{subs:{1:["O",2],3:["O",2]}}),
  fasHydroxy: zz("D-β-Hydroxyacyl-ACP",["R","","","","S–ACP"],{subs:{1:["OH","wedge"],3:["O",2]}}),
  fasEnoyl: zz("trans-Δ²-Enoyl-ACP",["R","","","","S–ACP"],{dbl:[1],subs:{3:["O",2]}}),
  fasLong: zz("Acyl-ACP (+2 C)",["R","","","","S–ACP"],{subs:{3:["O",2]}}),
  fasC16: zz("Palmitoyl-ACP",["ACP–S","","(CH₂)₁₄CH₃"],{subs:{1:["O",2]}}),
  mcoa: zz("Malonyl-CoA", ["⁻OOC", "", "", "S–CoA"], {subs: {2: ["O", 2]}, note: "CoA abbreviates coenzyme A. Carboxylation of acetyl-CoA adds the β-carboxylate."}),
  pal: zz("Palmitate", ["⁻OOC", "", "", "(CH₂)₁₂CH₃"], {note: "Saturated C16:0 fatty acid; the aliphatic tail is condensed."}),
  acylCoA: zz("Fatty acyl-CoA", ["R", "", "", "", "S–CoA"], {subs: {3: ["O", 2]}, note: "Palmitoyl-CoA (16:0) is the example for a long-chain acyl-CoA."}),
  acylShort: zz("Shortened acyl-CoA", ["R", "", "S–CoA"], {subs:{1:["O",2]}}),
  acylCarn: zz("Fatty acylcarnitine", ["R", "", "", "", "O", "Carnitine"], {subs: {3: ["O", 2]}, note: "Fatty acyl ester of carnitine transported by CACT."}),
  enoyl: zz("trans-Δ²-Enoyl-CoA", ["R", "", "", "", "S–CoA"], {dbl: [1], subs: {3: ["O", 2]}}),
  hacoa: zz("L-3-Hydroxyacyl-CoA", ["R", "", "", "", "S–CoA"], {subs: {1: ["OH", "hash"], 3: ["O", 2]}}),
  kacoa: zz("3-Ketoacyl-CoA", ["R", "", "", "", "S–CoA"], {subs: {1: ["O", 2], 3: ["O", 2]}}),
  aacoa: zz("Acetoacetyl-CoA", ["H₃C", "", "", "", "S–CoA"], {subs: {1: ["O", 2], 3: ["O", 2]}}),
  hmg: zz("3-Hydroxy-3-methylglutaryl-CoA", ["⁻OOC", "", "", "", "", "S–CoA"], {subs: {2: [["OH"], ["CH₃"]], 4: ["O", 2]}}),
  acac: zz("Acetoacetate", ["H₃C", "", "", carboxylate], {subs: {1: ["O", 2]}}),
  bhb: zz("D-3-Hydroxybutyrate", ["H₃C", "", "", carboxylate], {subs: {1: ["OH", "wedge"]}}),
  mev: zz("Mevalonate", ["HO", "", "", "", "", carboxylate], {subs: {3: [["OH"], ["CH₃"]]}}),
  ipp: zz("Isopentenyl pyrophosphate", ["H₂C", "", "", "", "OPP"], {dbl: [0], subs: {1: ["CH₃"]}}),
  sq: zz("Squalene (C₃₀)", ["Me₂C", "", "", "(C₅H₈)₄", "", "", "CMe₂"], {dbl: [0, 5], note: "Symmetric C30 polyene built from six isoprene units; cyclises to lanosterol and cholesterol."}),
  chol: molecule("Cholesterol (C₂₇)", {
    a1:[38,64],a2:[64,79],a3:[64,109],a4:[38,124],a5:[12,109],a6:[12,79],oh:[-14,124,"HO"],
    b1:[90,124],b2:[116,109],b3:[116,79],b4:[90,64],
    c1:[116,49],c2:[142,34],c3:[168,49],c4:[168,79],c5:[142,94],
    d1:[197,40],d2:[214,64],d3:[197,88],
    tail:[226,24,"C₈H₁₇"]
  }, [
    ["a1","a2"],["a2","a3"],["a3","a4"],["a4","a5"],["a5","a6"],["a6","a1"],["a5","oh"],
    ["a3","b1",2],["b1","b2"],["b2","b3"],["b3","b4"],["b4","a2"],
    ["b3","c1"],["c1","c2"],["c2","c3"],["c3","c4"],["c4","c5"],["c5","b2"],
    ["c3","d1"],["d1","d2"],["d2","d3"],["d3","c4"],["d1","tail"]
  ], "Four-ring sterol nucleus (regular 120° rings A–C and 108° ring D) with 3β-OH, Δ⁵ double bond and C8 side chain."),
  g3p: zz("sn-Glycerol 3-phosphate", ["HO", "", "", "", "OPO₃²⁻"], {subs: {2: ["OH", "wedge"]}}),
  lpa: zz("Lysophosphatidate", ["RCO₂", "", "OPO₃²⁻"], {subs: {1: ["OH"]}, note: "R denotes a fatty acyl chain."}),
  pa: zz("Phosphatidate", ["RCO₂", "", "OPO₃²⁻"], {subs: {1: ["O₂CR"]}, note: "R denotes a fatty acyl chain."}),
  dag: zz("Diacylglycerol", ["RCO₂", "", "OH"], {subs: {1: ["O₂CR"]}, note: "R denotes a fatty acyl chain."}),
  tag: zz("Triacylglycerol", ["RCO₂", "", "O₂CR"], {subs: {1: ["O₂CR"]}, note: "Three fatty acyl chains esterified to glycerol."}),

  // Purine precursors, nucleotides & degradation
  prpp: furanose("5-Phosphoribosyl 1-pyrophosphate", "OPP", "²⁻O₃POCH₂", {note: "α-D-Ribofuranose 5-phosphate bearing an activated C1 pyrophosphate."}),
  pra: furanose("5-Phosphoribosylamine", "NH₂", "²⁻O₃POCH₂", {note: "Inversion at C1 yields the β-anomer required for all nucleotides."}),
  gar: furanose("Glycinamide ribonucleotide (GAR)", "NH–CO–CH₂NH₃⁺", "²⁻O₃POCH₂"),
  fgar: furanose("FGAR", "NH–CO–CH₂NH–CHO", "²⁻O₃POCH₂"),
  fgam: furanose("FGAM", "NH–C(=NH)–CH₂NH–CHO", "²⁻O₃POCH₂"),
  air: furanose("AIR", "5-Aminoimidazole", "²⁻O₃POCH₂", {note: "Five-membered imidazole ring of the purine nucleus is now closed."}),
  cair: furanose("CAIR", "4-Carboxy-5-NH₂-imidazole", "²⁻O₃POCH₂"),
  saicar: furanose("SAICAR", "Imidazole–CO–Asp", "²⁻O₃POCH₂"),
  aicar: furanose("AICAR", "5-NH₂-imidazole-4-CONH₂", "²⁻O₃POCH₂"),
  faicar: furanose("FAICAR", "5-Formamido-imidazole-4-CONH₂", "²⁻O₃POCH₂"),
  imp: purineRing("Inosine 5′-monophosphate (IMP)", {c6: ["O", 2], b23: 2, rib: "Rib-5′-P"}),
  xmp: purineRing("Xanthosine 5′-monophosphate (XMP)", {c6: ["O", 2], c2: ["O", 2], rib: "Rib-5′-P"}),
  gmp: purineRing("Guanosine 5′-monophosphate (GMP)", {c6: ["O", 2], c2: ["H₂N", 1], b23: 2, rib: "Rib-5′-P"}),
  amp: purineRing("Adenosine 5′-monophosphate (AMP)", {n1: "N", b12: 2, b34: 2, c6: ["NH₂", 1], rib: "Rib-5′-P"}),
  sampa: purineRing("Adenylosuccinate", {n1: "N", b12: 2, b34: 2, c6: ["NH–Succ", 1], rib: "Rib-5′-P", note: "Aspartate is linked to C6; ADSL eliminates fumarate to yield AMP."}),
  ino: purineRing("Inosine", {c6: ["O", 2], b23: 2, rib: "Ribose"}),
  hyp: purineRing("Hypoxanthine", {c6: ["O", 2], b23: 2, n9: "NH"}),
  xan: purineRing("Xanthine", {c6: ["O", 2], c2: ["O", 2], n9: "NH"}),
  ura: purineRing("Urate (uric acid)", {c6: ["O", 2], c2: ["O", 2], c8: ["O", 2], b78: 1, n9: "NH", note: "Shown in the predominant lactam tautomer (pKa ≈ 5.4, largely urate monoanion at physiological pH)."}),

  // Pyrimidines
  dho: pyrimidineRing("L-Dihydroorotate", true, {c6: "⁻OOC"}),
  oro: pyrimidineRing("Orotate", false, {c6: "⁻OOC"}),
  omp: pyrimidineRing("Orotidine 5′-monophosphate (OMP)", false, {n1: "N", c6: "⁻OOC", rib: "Rib-5′-P"}),
  ump: pyrimidineRing("Uridine 5′-monophosphate (UMP)", false, {n1: "N", rib: "Rib-5′-P"}),
  udp: pyrimidineRing("Uridine 5′-diphosphate (UDP)", false, {n1: "N", rib: "Rib-5′-PP"}),
  utp: pyrimidineRing("Uridine 5′-triphosphate (UTP)", false, {n1: "N", rib: "Rib-5′-PPP"}),
  ctp: pyrimidineRing("Cytidine 5′-triphosphate (CTP)", false, {n1: "N", n3: "N", b34: 2, c4: ["NH₂", 1], rib: "Rib-5′-PPP"}),
  dump: pyrimidineRing("Deoxyuridine 5′-monophosphate (dUMP)", false, {n1: "N", rib: "dRib-5′-P"}),
  dtmp: pyrimidineRing("Deoxythymidine 5′-monophosphate (dTMP)", false, {n1: "N", c5: "CH₃", rib: "dRib-5′-P"}),

  // Energy cofactors
  adp: purineRing("Adenosine 5′-diphosphate (ADP)", {n1: "N", b12: 2, b34: 2, c6: ["NH₂", 1], rib: "Rib-5′-PP"}),
  atp: purineRing("Adenosine 5′-triphosphate (ATP)", {n1: "N", b12: 2, b34: 2, c6: ["NH₂", 1], rib: "Rib-5′-PPP", note: "Two phosphoanhydride bonds (α–β and β–γ) provide standard free energy for cellular work."}),
  nadh: nadHead("NADH", false),
  nadph: nadHead("NADPH", true),
  h2o: molecule("Water", {o:[103,65,"H₂O"]}, []),
  o2: molecule("Dioxygen", {a:[84,65,"O"],b:[122,65,"O"]}, [["a","b",2]])
});

// Add species attribution notes to existing M-CSA catalytic mechanism references
const _origCS = mechanisms["oaa:citrate"], _origAco = mechanisms["citrate:iso"];
mechanisms["oaa:citrate"] = () => _origCS().replace("Catalytic mechanism reference", "M-CSA entry 078 (Gallus gallus reference enzyme; mechanism conserved in human CS)");
mechanisms["citrate:iso"] = () => _origAco().replace("Catalytic mechanism reference", "M-CSA entry 552 (Bos taurus reference enzyme; mechanism conserved in human ACO2)");

// Additional step-by-step mechanisms across other classes
mechanisms["acoaC:mcoa"] = () => `<ol class="mechanism-steps">
  <li><b>Biotin carboxylation</b><p>ATP activates bicarbonate as carboxyphosphate, which transfers a carboxyl group to the N1′ nitrogen of the enzyme-bound biotin prosthetic group.</p></li>
  <li><b>Carboxyl transfer to acetyl-CoA</b><p>The flexible biotinyl-lysine arm swings to the carboxyltransferase active site, where acetyl-CoA enolate attacks carboxybiotin to yield malonyl-CoA.</p>
    ${structureScheme([["acoa", "a"]], [["mcoa", "c0 c0-c1"]], "→")}</li>
</ol>`;
mechanisms["pyrC:alaC"] = () => `<ol class="mechanism-steps">
  <li><b>Ping step (amino donation)</b><p>L-Glutamate forms an external aldimine with pyridoxal phosphate (PLP). Tautomerisation and hydrolysis release α-ketoglutarate and leave pyridoxamine phosphate (PMP).</p></li>
  <li><b>Pong step (amino acceptance)</b><p>Pyruvate condenses with PMP; ketimine-to-aldimine tautomerisation and hydrolysis release L-alanine and regenerate PLP.</p>
    ${structureScheme([["pyr", "b-o o"], ["glu", "b-n n"]], [["ala", "c1 s1 c1-s1"], ["akg", "b-o o"]], "⇌")}</li>
</ol>`;

Object.assign(chemistry, {
  // Update gap highlights for explicit 120° aldehyde C(=O)H
  "fbp:gap": {left:[["fbp","c-d"]], right:[["gap","a a-ao ao"],["dhap","b-o o"]], change:"Cleavage of the C3–C4 bond yields the two three-carbon triose phosphates."},
  "dhap:gap": {left:[["dhap","a b-o o"]], right:[["gap","a a-ao ao b-o o"]], change:"A ketone at C2 is converted into an aldehyde at C1."},
  "gap:bpg": {left:[["gap","a a-ao a-ah ah"]], right:[["bpg","a a-p p a-ox"]], change:"The C1 aldehyde is oxidized and inorganic phosphate is incorporated as an acyl phosphate. NAD⁺ becomes NADH."},

  // Glycogen & PPP
  "g6p:g1p": {left:[["g6p","f"]], right:[["g1p","c1 c1s c1-c1s"]], change:"The phosphoryl group shifts between C6 and C1 via a glucose 1,6-bisphosphate intermediate."},
  "g1p:udpg": {left:[["g1p","c1s"]], right:[["udpg","c1s c1-c1s"]], change:"Glucose 1-phosphate attacks α-phosphorus of UTP, forming UDP-glucose and releasing pyrophosphate."},
  "udpg:glycogen": {left:[["udpg","c1 c1s"]], right:[["glycogen","c1 c1s c1-c1s"]], change:"The glucosyl residue is transferred from UDP-glucose to the non-reducing C4 hydroxyl of glycogen in an α-1,4 linkage."},
  "glycogen:g1p": {left:[["glycogen","c1 c1s"]], right:[["g1p","c1 c1s c1-c1s"]], change:"Inorganic phosphate cleaves the α-1,4 glycosidic bond by phosphorolysis, yielding glucose 1-phosphate without ATP."},
  "g6p:pgl": {left:[["g6p","a a-ao ao"]], right:[["pgl","c1 c1o c1-c1o"]], change:"NADP⁺ oxidises C1 of glucose 6-phosphate to the C1 lactone carbonyl, producing the first NADPH."},
  "pgl:pg6": {left:[["pgl","c1 c1o o5"]], right:[["pg6","a a-b"]], change:"Hydrolysis opens the lactone ring to yield linear 6-phosphogluconate."},
  "pg6:ru5p": {left:[["pg6","a a-b"]], right:[["ru5p","a b bo b-bo"],["co2","b"]], change:"Oxidative decarboxylation removes C1 as CO₂, reduces NADP⁺ to NADPH, and forms the C2 ketone of ribulose 5-phosphate."},
  "ru5p:r5p": {left:[["ru5p","a b bo b-bo"]], right:[["r5p","a a-ao ao b"]], change:"Aldose–ketose isomerisation shifts the carbonyl from C2 to C1 via an enediol intermediate."},
  "ru5p:xu5p": {left:[["ru5p","c co"]], right:[["xu5p","c co"]], change:"Epimerisation inverts the stereochemistry at C3."},
  "r5p:s7p": {left:[["xu5p","a b c b-c"],["r5p","a a-ao"]], right:[["s7p","a b c b-c"],["gap","a a-ao"]], change:"TPP-dependent transketolase transfers a 2-carbon glycoaldehyde unit from xylulose 5-P onto ribose 5-P, yielding sedoheptulose 7-P and glyceraldehyde 3-P."},
  "s7p:e4p": {left:[["s7p","a b c d c-d"],["gap","a a-ao"]], right:[["f6p","a b c d c-d"],["e4p","a a-ao"]], change:"Transaldolase transfers a 3-carbon dihydroxyacetone unit from sedoheptulose 7-P onto glyceraldehyde 3-P via an active-site lysine Schiff base, yielding fructose 6-P and erythrose 4-P."},
  "e4p:f6p": {left:[["xu5p","a b c b-c"],["e4p","a a-ao"]], right:[["f6p","a b c b-c"],["gap","a a-ao"]], change:"Transketolase transfers a 2-carbon unit from a second xylulose 5-P onto erythrose 4-P, returning fructose 6-P and glyceraldehyde 3-P to glycolysis."},
  "fru:f1p": {left:[["fru","a"]], right:[["f1p","a"]], change:"Ketohexokinase (KHK) transfers the γ-phosphoryl group of ATP to C1 of D-fructose."},
  "f1p:dhap": {left:[["f1p","c-d"]], right:[["dhap","a b-o"],["gap","a a-ao"]], change:"Aldolase B cleaves C3–C4 to yield DHAP and D-glyceraldehyde, which triokinase (TKFC) phosphorylates to glyceraldehyde 3-P."},
  "gal:g1p": {left:[["gal","d do"]], right:[["g1p","c4 oh4 c1s"]], change:"The 3-step Leloir pathway phosphorylates C1 and epimerises the C4 hydroxyl (via UDP-galactose) to produce glucose 1-phosphate."},
  "malC:pyrC": {left:[["mal","b-o o c-d d"]], right:[["pyr","b-o o c"],["co2","b"]], change:"Oxidative decarboxylation oxidises the C2 alcohol to a ketone and removes C4 as CO₂ while reducing NADP⁺ to NADPH."},
  "glyc:g3p": {left:[["glyc","c4"]], right:[["g3p","c4"]], change:"Hepatic glycerol kinase transfers a phosphoryl group from ATP to the sn-3 hydroxyl of glycerol."},
  "dag:pchol": {left:[["dag","c2"]], right:[["pchol","c2"]], change:"Phosphocholine is transferred from CDP-choline onto the sn-3 hydroxyl of diacylglycerol, forming phosphatidylcholine."},
  "chol:bile": {left:[["chol","a3-b1 tail"]], right:[["bile","oh7 oh12 tail"]], change:"CYP7A1 initiates 7α-hydroxylation followed by ring saturation, 12α-hydroxylation and side-chain oxidation to yield primary bile acids."},
  "chol:chole": {left:[["chol","oh a5"]], right:[["chole","est a5"]], change:"ACAT2/SOAT2 esterifies the 3β-hydroxyl of cholesterol with a long-chain fatty acyl-CoA."},
  "scoa:alaHeme": {left:[["scoa","a a-b"],["gly","c1 c2"]], right:[["alaHeme","c1-c2 c2"],["co2","b"]], change:"PLP-dependent ALAS1 condenses glycine onto the succinyl carbonyl with loss of CoA-SH and CO₂, forming δ-aminolevulinate."},
  "ser:cys": {left:[["ser","c0 c0-c1"]], right:[["cys","c0 c0-c1"]], change:"Two-step transsulfuration (CBS, CTH) replaces the β-hydroxyl of serine with the thiol sulfur donated by homocysteine."},
  "cys:gsh": {left:[["cys","s2 c3"],["glu","e"],["gly","c0"]], right:[["gsh","c0 c2"]], change:"Two ATP-dependent peptide ligations join glutamate (γ-carboxyl), cysteine and glycine into glutathione (GSH)."},
  "gluC:proC": {left:[["glu","b-n e"]], right:[["pro","n c5 n-c2"]], change:"Reduction of the γ-carboxylate followed by spontaneous cyclisation and NADPH reduction forms the five-membered pyrrolidine ring of L-proline."},
  "aspC:asnC": {left:[["asp","d"]], right:[["asn","c0 c0-c1"]], change:"ATP activates the β-carboxylate of aspartate and glutamine's amide nitrogen forms the asparagine side-chain amide."},
  "ade:amp": {left:[["ade","n9"],["prpp","c1 c1s"]], right:[["amp","n9 rib n9-rib"]], change:"APRT attaches free adenine directly to C1 of PRPP, salvaging AMP in a single step."},
  "dtmp:baba": {left:[["dtmp","c5-c6 c2"]], right:[["baba","c0 c1 c2"]], change:"Reductive ring saturation (DPYD) and hydrolytic ring cleavage (DPYS, UPB1) break thymine down to β-aminoisobutyrate."},
  "facoaShort:facoaM": {left:[["acylShort","","Acyl-CoA (Cₙ₋₂)"]], right:[["acylShort","","Next substrate (same chain)"]], change:"The shortened product becomes the next substrate without a change in structure. The chain-length index resets for the next round."},
  "r5p:prpp": {left:[["r5p","a a-ao ao"]], right:[["prpp","c1 c1s c1-c1s"]], change:"ATP donates an intact pyrophosphoryl group to the C1 hydroxyl of ribose 5-phosphate."},
  "pyrC:lac": {left:[["pyr","b-o o"]], right:[["lac","c1 s1 c1-s1"]], change:"NADH reduces the C2 ketone of pyruvate to the (2S) secondary alcohol of L-lactate."},

  // Lipids
  "acoaC:mcoa": {left:[["acoa","a"]], right:[["mcoa","c0 c0-c1"]], change:"Biotin-dependent carboxylation adds CO₂ (from HCO₃⁻) to the acetyl methyl carbon, forming malonyl-CoA."},
  "pal:palCoA": {left:[["pal","c0"],["coash","b"]], right:[["acylCoA","c3 c4 c3-c4"]], change:"ATP-dependent adenylation activates the carboxylate for thioester formation with CoA-SH."},
  "palCoA:palCarn": {left:[["acylCoA","c3-c4"]], right:[["acylCarn","c3-c4"]], change:"CPT1 transfers the palmitoyl group from CoA to the hydroxyl group of carnitine, releasing CoA."},
  "palCarn:palCarnM": {left:[["acylCarn","","Palmitoylcarnitine (IMS)"]], right:[["acylCarn","","Palmitoylcarnitine (matrix)"]], change:"CACT exchanges cytosolic/IMS acylcarnitine for matrix carnitine without covalent change."},
  "palCarnM:facoaM": {left:[["acylCarn","c3-c4"],["coash","b"]], right:[["acylCoA","c3 c4 c3-c4"]], change:"CPT2 transfers the acyl group back onto matrix CoA-SH, releasing free carnitine."},
  "facoaM:enoyl": {left:[["acylCoA","c1 c2 c1-c2"]], right:[["enoyl","c1 c2 c1-c2"]], change:"FAD removes two hydrogens across Cα–Cβ to introduce a trans-Δ² double bond."},
  "enoyl:hacoa": {left:[["enoyl","c1 c2 c1-c2"]], right:[["hacoa","c1 s1 c1-s1"]], change:"Stereospecific hydration across the double bond places an L-3-hydroxyl group on Cβ."},
  "hacoa:kacoa": {left:[["hacoa","c1 s1 c1-s1"]], right:[["kacoa","c1 s1 c1-s1"]], change:"NAD⁺ oxidises the β-hydroxyl group to a β-ketone, producing matrix NADH."},
  "kacoa:acoaB": {left:[["kacoa","c1-c2"],["coash","b"]], right:[["acoa","a b-c c"],["acylShort","c1-c2"]], change:"Thiolytic cleavage of the Cα–Cβ bond releases acetyl-CoA and a two-carbon-shortened acyl-CoA."},
  "acoaB:aacoaM": {left:[["acoa","a b-c","2 × Acetyl-CoA"]], right:[["aacoa","c1 c2 c1-c2"],["coash","b"]], change:"Claisen condensation of two acetyl-CoA molecules forms acetoacetyl-CoA and releases CoA-SH."},
  "aacoaM:hmgM": {left:[["aacoa","c1 s1"],["acoa","a"]], right:[["hmg","c2 s2 c2-s2"]], change:"A third acetyl-CoA condenses onto the β-ketone of acetoacetyl-CoA, followed by thioester hydrolysis."},
  "hmgM:acac": {left:[["hmg","c2-c3"]], right:[["acac","c1 s1"],["acoa","a"]], change:"Cleavage of the C3–C4 bond releases acetoacetate and regenerates acetyl-CoA."},
  "acac:bhb": {left:[["acac","c1 s1 c1-s1"]], right:[["bhb","c1 s1 c1-s1"]], change:"NADH reduces the ketone of acetoacetate to the secondary alcohol of D-3-hydroxybutyrate."},
  "dhap:g3p": {left:[["dhap","b-o o"]], right:[["g3p","c2 s2 c2-s2"]], change:"NADH reduces the C2 ketone of DHAP to yield the glycerol 3-phosphate backbone."},
  "pa:dag": {left:[["pa","c2"]], right:[["dag","c2"]], change:"Hydrolysis removes the C3 phosphate ester, leaving 1,2-diacylglycerol."},
  "dag:tag": {left:[["dag","c2"],["acylCoA","c3-c4"]], right:[["tag","c2"]], change:"Esterification of the third acyl chain completes triacylglycerol synthesis."},
  "hmgC:mev": {left:[["hmg","c4 c5 c4-c5"]], right:[["mev","c0 c1 c0-c1"]], change:"Two successive NADPH reductions convert the thioester of HMG-CoA to the primary alcohol of mevalonate."},
  "ipp:sq": {left:[["ipp","c0-c1 c4"]], right:[["sq","c0-c1 c5-c6"]], change:"Six five-carbon isoprenoid units condense tail-to-head and head-to-head to form linear C30 squalene."},
  "sq:chol": {left:[["sq","c0-c1"]], right:[["chol","oh a5"]], change:"Epoxidation, polyene cyclisation (lanosterol) and oxidative demethylations produce the four-ring cholesterol nucleus."},

  // Amino acids & urea cycle
  "pyrC:alaC": {left:[["pyr","b-o o"],["glu","b-n n"]], right:[["ala","c1 s1 c1-s1"],["akg","b-o o"]], change:"PLP transfers the α-amino group from glutamate to pyruvate, forming L-alanine and α-ketoglutarate."},
  "oaaC:aspC": {left:[["oaa","b-o o"],["glu","b-n n"]], right:[["asp","b-n n"],["akg","b-o o"]], change:"PLP transfers the α-amino group from glutamate to oxaloacetate, forming L-aspartate and α-ketoglutarate."},
  "ser:glycine": {left:[["ser","c0 c1 c0-c1"]], right:[["gly","c1"],["mthf","ch2"]], change:"SHMT transfers the β-carbon of serine onto tetrahydrofolate, yielding glycine and 5,10-methylene-THF."},
  "gluM:akg": {left:[["glu","b-n n"]], right:[["akg","b-o o"],["nh4","n"]], change:"Oxidative deamination removes the α-amino group as NH₄⁺ and oxidises the α-carbon to a ketone."},
  "gluC:glnC": {left:[["glu","e"],["nh4","n"]], right:[["gln","c0 c0-c1"]], change:"ATP activates the γ-carboxylate of glutamate and ammonia displaces phosphate to form the amide."},
  "glnM:gluM": {left:[["gln","c0 c0-c1"]], right:[["glu","e"],["nh4","n"]], change:"Hydrolysis of the γ-amide releases NH₄⁺ and regenerates L-glutamate inside the matrix."},
  "nh4M:cpM": {left:[["nh4","n"]], right:[["carbp","n c n-c"]], change:"Two ATP molecules activate bicarbonate and phosphorylate carbamate to produce mitochondrial carbamoyl phosphate."},
  "cpM:citM": {left:[["carbp","c c-p p"],["orn","c0"]], right:[["cit","c1-c2 c2 c1"]], change:"The δ-amino group of ornithine attacks the carbamoyl carbon, displacing phosphate to yield L-citrulline."},
  "citrC:argsucc": {left:[["cit","c1 s1"],["asp","n"]], right:[["argsucc","c1 c2 c1-c2"]], change:"ATP activates the ureido oxygen of citrulline so aspartate's amino group can condense to form argininosuccinate."},
  "argsucc:arg": {left:[["argsucc","c2 c3 c2-c3"]], right:[["arg","c1 s1"],["fum","b-c"]], change:"Non-hydrolytic β-elimination cleaves C–N, releasing fumarate and leaving the guanidino group of L-arginine."},
  "arg:ornC": {left:[["arg","c1-c2"]], right:[["urea","c1 s1 c1-s1"],["orn","c0"]], change:"Manganese-assisted hydrolysis cleaves the guanidino group, releasing urea and regenerating L-ornithine."},
  "fumM2:malC": {left:[["fum","b-c"]], right:[["mal","b-c b-o o"]], change:"Water adds across the trans double bond of fumarate to form cytosolic L-malate."},
  "gluM:nag": {left:[["glu","b-n n"],["acoa","b-c c"]], right:[["nag","c1 c2 c1-c2"]], change:"Acetylation of glutamate's α-amino group produces N-acetylglutamate, the obligate activator of CPS1."},
  "phe:tyr": {left:[["phe","r5"]], right:[["tyr","ho r5-ho"]], change:"Tetrahydrobiopterin-dependent monooxygenation introduces a para-hydroxyl group onto the phenyl ring."},

  // Nucleotides
  "prpp:pra": {left:[["prpp","c1 c1s c1-c1s"]], right:[["pra","c1 c1s c1-c1s"]], change:"Glutamine's amide nitrogen displaces C1 pyrophosphate with inversion of configuration, committing PRPP to purine synthesis."},
  "imp:sampa": {left:[["imp","c6 s6 c6-s6"],["asp","n"]], right:[["sampa","c6 s6 c6-s6"]], change:"GTP activates C6 of IMP so aspartate's amino group condenses to form adenylosuccinate."},
  "sampa:amp": {left:[["sampa","c6 s6 c6-s6"]], right:[["amp","c6 s6 c6-s6"],["fum","b-c"]], change:"Elimination of fumarate leaves the 6-amino group of AMP."},
  "imp:xmp": {left:[["imp","c2"]], right:[["xmp","c2 s2 c2-s2"]], change:"NAD⁺-dependent oxidation introduces a C2 carbonyl oxygen, forming XMP."},
  "xmp:gmp": {left:[["xmp","c2 s2 c2-s2"]], right:[["gmp","c2 s2 c2-s2"]], change:"ATP activates C2 of XMP and glutamine's amide nitrogen replaces the carbonyl oxygen to give GMP."},
  "hyp:imp": {left:[["hyp","n9"],["prpp","c1 c1s"]], right:[["imp","n9 rib n9-rib"]], change:"HPRT1 attaches the hypoxanthine base directly onto C1 of PRPP, salvaging IMP without de novo assembly."},
  "hyp:xan": {left:[["hyp","c2"]], right:[["xan","c2 s2 c2-s2"]], change:"Molybdopterin-dependent oxidation introduces a carbonyl oxygen at C2."},
  "xan:ura": {left:[["xan","c8"]], right:[["ura","c8 s8 c8-s8"]], change:"Second oxidation at C8 produces urate, the terminal purine catabolite in humans."},
  "cAsp:dho": {left:[["cAsp","a n2"]], right:[["dho","n1 c6 n3 c2"]], change:"Intramolecular dehydration closes the six-membered pyrimidine ring to form L-dihydroorotate."},
  "dho:oro": {left:[["dho","c5 c6 c5-c6"]], right:[["oro","c5 c6 c5-c6"]], change:"FMN-dependent oxidation creates the C5=C6 double bond of orotate, reducing inner-membrane ubiquinone to ubiquinol."},
  "oro:omp": {left:[["oro","n1"],["prpp","c1 c1s"]], right:[["omp","n1 rib n1-rib"]], change:"N1 of orotate displaces pyrophosphate from PRPP to form the glycosidic bond of OMP."},
  "omp:ump": {left:[["omp","c6 s6 c6-s6"]], right:[["ump","c6"],["co2","b"]], change:"Decarboxylation at C6 produces UMP."},
  "utp:ctp": {left:[["utp","c4 s4 c4-s4"]], right:[["ctp","c4 s4 c4-s4"]], change:"ATP activates the C4 carbonyl of UTP and glutamine's amide nitrogen replaces it to form CTP."},
  "dump:dtmp": {left:[["dump","c5"],["mthf","ch2"]], right:[["dtmp","c5 s5 c5-s5"]], change:"5,10-Methylene-THF donates both a one-carbon unit and a hydride, installing the C5 methyl group of dTMP."},

  // Energy
  "nadhM:qh2": {left:[["nadh","c4 h4a h4b c4-h4a c4-h4b"],["q","top bottom"]], right:[["qh2","top bottom a-top d-bottom"]], change:"Complex I transfers two electrons from NADH via FMN and Fe–S clusters to reduce ubiquinone to ubiquinol while pumping 4 H⁺."},
  "adpM:atpM": {left:[["adp","rib"]], right:[["atp","rib"]], change:"Proton-driven rotation of ATP synthase joins inorganic phosphate to the β-phosphate of ADP, forming ATP."}
});
// Keep g6p:f6p highlight consistent with 120° aldehyde C1=O
chemistry["g6p:f6p"] = {left:[["g6p","a a-ao ao b bo b-bo"]], right:[["f6p","a b bo b-bo"]], change:"The aldose carbonyl at C1 becomes a ketose carbonyl at C2 through an enediol intermediate."};


// ===== Expansion: verified literature regulation, hormones, controls, guide & pathway zones =====
// Every PubMed PMID below was individually verified against NCBI PubMed E-utilities (title, authors, year).
Object.assign(regulationSources,{
  glycogenIns:{url:"https://pubmed.ncbi.nlm.nih.gov/8524413/",label:"Cross et al., 1995 (Nature)",context:"Insulin–PKB/Akt phosphorylation and inactivation of GSK-3, promoting glycogen synthase dephosphorylation."},
  glycogenGluc:{url:"https://reactome.org/content/detail/R-HSA-70221",label:"Reactome: Glycogen breakdown",context:"Curated human cAMP–PKA–phosphorylase kinase activation of hepatic glycogen phosphorylase (PYGL)."},
  accAmpk:{url:"https://pubmed.ncbi.nlm.nih.gov/16545081/",label:"Brownsey et al., 2006 (Biochem. Soc. Trans.)",context:"Review of acetyl-CoA carboxylase control by insulin, AMPK/PKA phosphorylation, citrate polymerisation and acyl-CoA feedback."},
  srebpLip:{url:"https://pubmed.ncbi.nlm.nih.gov/12858575/",label:"Horton et al., 2002 (Cold Spring Harb. Symp. Quant. Biol.)",context:"SREBP-1c and SREBP-2 transcriptional regulation of hepatic lipogenic (FASN, ACACA, G6PD) and cholesterogenic genes."},
  hmgcrAmpk:{url:"https://pubmed.ncbi.nlm.nih.gov/2387404/",label:"Clarke & Hardie, 1990 (FEBS Lett.)",context:"AMP-activated protein kinase phosphorylation and inactivation of HMG-CoA reductase at the regulatory serine site."},
  hmgcrSterol:{url:"https://pubmed.ncbi.nlm.nih.gov/38319967/",label:"Faulkner et al., 2024 (PNAS)",context:"Direct sterol binding accelerates ER-associated ubiquitin-mediated degradation of HMG-CoA reductase."},
  cpt1Mal:{url:"https://pubmed.ncbi.nlm.nih.gov/10861226/",label:"McGarry & Brown, 2000 (Biochem. J.)",context:"Malonyl-CoA sensitivity of purified rat liver carnitine palmitoyltransferase I (CPT1), coupling lipogenesis to β-oxidation."},
  ketogen:{url:"https://pubmed.ncbi.nlm.nih.gov/28178565/",label:"Puchalska & Crawford, 2017 (Cell Metab.)",context:"Review of hepatic ketogenesis, fasting transcriptional induction of HMGCS2 and systemic ketone body signaling."},
  ureaGluc:{url:"https://pubmed.ncbi.nlm.nih.gov/12055339/",label:"Morris, 2002 (Annu. Rev. Nutr.)",context:"Review of hormonal (glucagon/cAMP) and dietary transcriptional regulation of hepatic urea cycle enzymes including CPS1."},
  tatCort:{url:"https://pubmed.ncbi.nlm.nih.gov/2885194/",label:"Schmid et al., 1987 (Eur. J. Biochem.)",context:"Primary hepatocytes: transcriptional activation of the tyrosine aminotransferase (TAT) gene by glucocorticoids and cAMP."},
  g6pdNadph:{url:"https://pubmed.ncbi.nlm.nih.gov/4154743/",label:"Eggleston & Krebs, 1974 (Biochem. J.)",context:"Rat liver biochemical study of pentose phosphate cycle regulation by the NADPH/NADP⁺ ratio at G6PD."},
  pyglGlc:{url:"https://pubmed.ncbi.nlm.nih.gov/7487940/",label:"Board et al., 1995 (Biochem. J.)",context:"Rat hepatocytes: glucose promotes inactivation of glycogen phosphorylase a and activation of glycogen synthase."},
  cps1Nag:{url:"https://pubmed.ncbi.nlm.nih.gov/20303810/",label:"Caldovic et al., 2010 (Mol. Genet. Metab.)",context:"Review of N-acetylglutamate synthase (NAGS), arginine activation and obligate NAG activation of CPS1."},
  cyp7a1Fxr:{url:"https://pubmed.ncbi.nlm.nih.gov/34290896/",label:"Chiang & Ferrell, 2020 (Liver Res.)",context:"Review of cholesterol 7α-hydroxylase (CYP7A1) feedback repression by bile acids via FXR signaling."},
  alas1Heme:{url:"https://pubmed.ncbi.nlm.nih.gov/16122419/",label:"Handschin et al., 2005 (Cell)",context:"Mouse liver and hepatocyte study of hepatic ALAS1 nutritional regulation and feedback control by heme."},
  prppPurine:{url:"https://pubmed.ncbi.nlm.nih.gov/14235537/",label:"Caskey et al., 1964 (J. Biol. Chem.)",context:"Biochemical enzymology of synergistic feedback inhibition of PPAT by purine ribonucleotides and activation by PRPP."},
  lehninger:{url:null,label:"Lehninger Principles of Biochemistry, 6th ed.",context:"Standard textbook hepatocyte allosteric / covalent regulation (Chapters 14–22)."}
});

const addRule=(hormone,code,direction,timescale,mechanism,sourceKey)=>{hormones[hormone].effects[code]=rule(direction,timescale,mechanism,sourceKey);};
addRule("insulin","GYS2",1,"minutes","Insulin–AKT signaling phosphorylates and inhibits GSK-3 while favouring protein phosphatase 1, shifting hepatic glycogen synthase to its dephosphorylated active form.","glycogenIns");
addRule("insulin","PYGL",-1,"minutes","Insulin-favored protein phosphatase 1 dephosphorylates hepatic glycogen phosphorylase a to the less active b form, halting glycogen breakdown.","glycogenIns");
addRule("insulin","ACACA",1,"minutes","Insulin promotes dephosphorylation of acetyl-CoA carboxylase, relieving AMPK/PKA inhibition and enabling citrate-driven polymerisation.","accAmpk");
addRule("insulin","FASN·KS",1,"hours","Insulin activates SREBP-1c, increasing transcription of fatty acid synthase and other hepatic lipogenic enzymes over hours.","srebpLip");
addRule("insulin","HMGCR",1,"minutes","Insulin opposes AMPK-mediated phosphorylation, favouring the dephosphorylated active state of HMG-CoA reductase.","hmgcrAmpk");
addRule("insulin","G6PD",1,"hours","Insulin and SREBP-1c increase hepatic lipogenic gene expression including G6PD, expanding NADPH supply for fatty acid synthesis.","srebpLip");
addRule("insulin","CPT1",-1,"minutes","Indirect reciprocal control: insulin activates ACACA so malonyl-CoA rises and allosterically inhibits CPT1, suppressing fatty acid oxidation.","cpt1Mal");

addRule("glucagon","PYGL",1,"minutes","Glucagon–cAMP–PKA signaling activates phosphorylase kinase, which phosphorylates and activates hepatic glycogen phosphorylase a.","glycogenGluc");
addRule("glucagon","GYS2",-1,"minutes","PKA-dependent phosphorylation inactivates hepatic glycogen synthase, preventing simultaneous glycogen synthesis and breakdown.","glycogenGluc");
addRule("glucagon","ACACA",-1,"minutes","Glucagon signaling (via PKA and AMPK) phosphorylates and inhibits acetyl-CoA carboxylase, lowering cytosolic malonyl-CoA.","accAmpk");
addRule("glucagon","HMGCR",-1,"minutes","AMPK-dependent phosphorylation inactivates HMG-CoA reductase when cellular energy must be conserved.","hmgcrAmpk");
addRule("glucagon","CPT1",1,"minutes","Indirect reciprocal control: inhibition of ACACA lowers malonyl-CoA, relieving CPT1 inhibition so β-oxidation and ketogenesis accelerate.","cpt1Mal");
addRule("glucagon","HMGCS2",1,"hours","Fasting glucagon signaling cooperates with PPARα/PGC-1α to induce mitochondrial HMGCS2 transcription, boosting ketogenic capacity.","ketogen");
addRule("glucagon","CPS1",1,"hours","Glucagon–cAMP signaling increases transcription of hepatic urea cycle genes including CPS1 during fasting amino acid catabolism.","ureaGluc");

addRule("epinephrine","PYGL",1,"minutes","Epinephrine acts through hepatic β-adrenergic (cAMP/PKA) and α₁-adrenergic (Ca²⁺) pathways to activate phosphorylase kinase and glycogen phosphorylase.","glycogenGluc");
addRule("epinephrine","GYS2",-1,"minutes","Catecholamine-driven phosphorylation by PKA and Ca²⁺-dependent kinases inactivates hepatic glycogen synthase.","glycogenGluc");

addRule("cortisol","TAT",1,"hours","Glucocorticoid receptor (GR) binding cooperates with cAMP signaling to strongly induce hepatic tyrosine aminotransferase (TAT) transcription.","tatCort");

hormones.insulin.description="Favors hepatic glycolysis, glycogen storage, lipogenesis and sterol synthesis while suppressing gluconeogenesis and β-oxidation. Activity rules assume glucose availability.";
hormones.glucagon.description="Favors hepatic glucose production, glycogenolysis, fatty acid β-oxidation, ketogenesis and urea cycle capacity via rapid cAMP signaling and slower transcriptional programs.";
hormones.epinephrine.description="Rapid fight-or-flight mobilization: hepatic glycogenolysis (PYGL +, GYS2 −) and the β-adrenergic inhibition of liver pyruvate kinase (PKLR −).";
hormones.cortisol.description="Slower glucocorticoid receptor transcriptional program: induces hepatic gluconeogenic (PCK1, G6PC1) and amino acid catabolic (TAT) enzymes during prolonged fasting or stress.";

// Allosteric / covalent control points coupling oxidation and biosynthesis — every entry includes a verified source key.
const controls=[
  {src:"mcoa",label:"Malonyl-CoA",target:"CPT1",sign:-1,kind:"Allosteric",arc:-0.26,source:"cpt1Mal",text:"Malonyl-CoA, the first committed intermediate of fatty acid synthesis, inhibits CPT1. Newly made fatty acids therefore cannot enter mitochondria to be burned, preventing a futile cycle."},
  {src:"citC",label:"Citrate",target:"ACACA",sign:1,kind:"Allosteric",arc:0.32,source:"accAmpk",text:"Cytosolic citrate signals abundant carbon and energy; it promotes polymerisation of acetyl-CoA carboxylase into active filaments."},
  {src:"palCoA",label:"Palmitoyl-CoA",target:"ACACA",sign:-1,kind:"Feedback",arc:-0.20,source:"accAmpk",text:"Long-chain fatty acyl-CoA, the end product of lipogenesis, feedback-inhibits acetyl-CoA carboxylase."},
  {src:null,label:"AMPK",target:"ACACA",sign:-1,kind:"Covalent",source:"accAmpk",text:"AMP-activated protein kinase phosphorylates and inhibits ACC when ATP is low, switching off lipogenesis and (via falling malonyl-CoA) switching on β-oxidation."},
  {src:null,label:"AMPK",target:"HMGCR",sign:-1,kind:"Covalent",source:"hmgcrAmpk",text:"AMPK phosphorylates and inactivates HMG-CoA reductase during energy stress."},
  {src:"chol",label:"Cholesterol",target:"HMGCR",sign:-1,kind:"Feedback",arc:-0.13,source:"hmgcrSterol",text:"Sterols bind HMG-CoA reductase to accelerate ER-associated degradation and block SREBP-2 processing, limiting sterol synthesis."},
  {src:"citC",label:"Citrate",target:"PFK-1",sign:-1,kind:"Allosteric",arc:-0.18,source:"lehninger",text:"When carbon supply exceeds immediate oxidative demand, citrate can accumulate in the cytosol. It strengthens ATP inhibition of PFK-1, slowing commitment to glycolysis. The same citrate also activates acetyl-CoA carboxylase."},
  {src:"atpC",label:"ATP",target:"PFK-1",sign:-1,kind:"Allosteric",source:"lehninger",text:"ATP donates phosphate at the catalytic site. At high concentrations it also binds a regulatory site, reducing affinity for fructose 6-phosphate."},
  {src:"amp",label:"AMP / ADP",target:"PFK-1",sign:1,kind:"Allosteric",source:"lehninger",text:"As ATP is consumed, ADP rises. Adenylate kinase converts two ADP to ATP and AMP. These signals relieve ATP inhibition of PFK-1."},
  {src:null,label:"Fructose 2,6-BP",target:"PFK-1",sign:1,kind:"Allosteric",source:"insulinF26",text:"Fructose 2,6-bisphosphate increases affinity for fructose 6-P and counteracts ATP inhibition. The liver adjusts this signal via PFK-2/FBPase-2 in response to insulin and glucagon."},
  {src:"atpC",label:"ATP",target:"PKLR",sign:-1,kind:"Allosteric",source:"lehninger",text:"High ATP restrains liver pyruvate kinase when energy demand is low."},
  {src:"amp",label:"AMP, F2,6BP",target:"FBP1",sign:-1,kind:"Allosteric",source:"fbp",text:"AMP and fructose 2,6-bisphosphate inhibit FBPase-1 while activating PFK-1. Reciprocal regulation limits futile cycling."},
  {src:"fbp",label:"Fructose 1,6-BP",target:"PKLR",sign:1,kind:"Feed-forward",arc:-0.26,source:"lehninger",text:"Feed-forward activation: the product of PFK-1 activates liver pyruvate kinase."},
  {src:"alaC",label:"Alanine",target:"PKLR",sign:-1,kind:"Allosteric",arc:0.36,source:"lehninger",text:"Alanine inhibits liver pyruvate kinase so gluconeogenic PEP is not recycled back to pyruvate."},
  {src:"f6p",label:"Fructose 6-P",target:"GCK",sign:-1,kind:"Allosteric",arc:0.42,source:"lehninger",text:"Fructose 6-phosphate promotes glucokinase regulatory protein (GKRP) sequestration of GCK in the nucleus; high glucose releases it."},
  {src:"acoa",label:"Acetyl-CoA",target:"PC",sign:1,kind:"Allosteric",arc:0.35,source:"lehninger",text:"Acetyl-CoA from β-oxidation is an obligate allosteric activator of pyruvate carboxylase, steering pyruvate toward gluconeogenesis and replenishing oxaloacetate."},
  {src:"acoa",label:"Acetyl-CoA, NADH",target:"PDH",sign:-1,kind:"Covalent / feedback",arc:-0.45,source:"lehninger",text:"Acetyl-CoA and NADH activate PDH kinase (phosphorylation) and inhibit PDH directly; active β-oxidation therefore spares glucose."},
  {src:null,label:"NADH, ATP",target:"IDH3",sign:-1,kind:"Allosteric",source:"lehninger",text:"NADH and ATP inhibit isocitrate dehydrogenase; ADP and Ca²⁺ activate it."},
  {src:null,label:"NADH, succinyl-CoA",target:"OGDH",sign:-1,kind:"Feedback",source:"lehninger",text:"Product inhibition by NADH and succinyl-CoA; Ca²⁺ activates the complex."},
  {src:"nadph",label:"NADPH",target:"G6PD",sign:-1,kind:"Feedback",arc:0.36,source:"g6pdNadph",text:"NADPH competes with NADP⁺ at G6PD, so oxidative PPP flux tracks biosynthetic NADPH demand."},
  {src:"g6p",label:"Glucose 6-P",target:"GYS2",sign:1,kind:"Allosteric",arc:0.26,source:"pyglGlc",text:"Glucose 6-phosphate allosterically activates even phosphorylated glycogen synthase, coupling storage to substrate supply."},
  {src:"glc",label:"Glucose",target:"PYGL",sign:-1,kind:"Allosteric",arc:-0.24,source:"pyglGlc",text:"In liver, free glucose binds glycogen phosphorylase a and promotes dephosphorylation to the inactive b state."},
  {src:"nag",label:"N-Acetylglutamate",target:"CPS1",sign:1,kind:"Allosteric",arc:-0.35,source:"cps1Nag",text:"CPS1 is virtually inactive without N-acetylglutamate, tying urea synthesis tightly to amino acid catabolic load."},
  {src:"arg",label:"Arginine",target:"NAGS",sign:1,kind:"Allosteric",arc:null,source:"cps1Nag",text:"Arginine stimulates N-acetylglutamate synthase, raising NAG to accelerate CPS1."},
  {src:"acoaB",label:"Acetyl-CoA",target:"HADHB",sign:-1,kind:"Feedback",arc:0.48,source:"lehninger",text:"A high acetyl-CoA/CoA ratio inhibits 3-ketoacyl-CoA thiolase, braking β-oxidation."},
  {src:"nadhM",label:"NADH",target:"HADHA (HAD)",sign:-1,kind:"Feedback",arc:null,source:"lehninger",text:"A high NADH/NAD⁺ ratio inhibits 3-hydroxyacyl-CoA dehydrogenase, coupling β-oxidation to respiratory chain capacity."},
  {src:null,label:"ADP",target:"ATP synthase",sign:1,kind:"Respiratory control",source:"lehninger",text:"Low ADP limits ATP synthase and proton re-entry; the resulting high Δp slows electron transport until ADP rises."},
  {src:null,label:"ADP, GDP",target:"GLUD1",sign:1,kind:"Allosteric",source:"lehninger",text:"ADP and GDP activate glutamate dehydrogenase to feed α-ketoglutarate to the TCA cycle; ATP and GTP inhibit it."},
  {src:"prpp",label:"PRPP",target:"PPAT",sign:1,kind:"Allosteric",arc:0.42,source:"prppPurine",text:"PRPP activates the committed step of de novo purine biosynthesis."},
  {src:"imp",label:"IMP, AMP, GMP",target:"PPAT",sign:-1,kind:"Feedback",arc:0.24,source:"prppPurine",text:"Purine nucleotides synergistically feedback-inhibit PPAT."},
  {src:"amp",label:"AMP",target:"ADSS",sign:-1,kind:"Feedback",arc:0.42,source:"lehninger",text:"AMP feedback-inhibits adenylosuccinate synthetase."},
  {src:"gmp",label:"GMP",target:"IMPDH",sign:-1,kind:"Feedback",arc:-0.42,source:"lehninger",text:"GMP inhibits IMP dehydrogenase; reciprocal ATP/GTP co-substrate use keeps AMP and GMP balanced."},
  {src:"utp",label:"UTP",target:"CAD (CPS2)",sign:-1,kind:"Feedback",arc:-0.28,source:"lehninger",text:"UTP feedback-inhibits cytosolic CPS2."},
  {src:"prpp",label:"PRPP",target:"CAD (CPS2)",sign:1,kind:"Allosteric",arc:null,source:"lehninger",text:"PRPP activates CPS2, coordinating pyrimidine assembly with ribose 5-phosphate supply."},
  {src:"ctp",label:"CTP",target:"CTPS1",sign:-1,kind:"Feedback",arc:0.45,source:"lehninger",text:"CTP feedback-inhibits CTP synthetase."},
  {src:null,label:"ADP, GDP",target:"PRPS1",sign:-1,kind:"Allosteric",source:"lehninger",text:"ADP and GDP inhibit PRPP synthetase when cellular energy charge drops."},
  {src:"bile",label:"Bile acids",target:"CYP7A1",sign:-1,kind:"Feedback (FXR)",arc:-0.45,source:"cyp7a1Fxr",text:"Bile acids activate nuclear receptor FXR, repressing CYP7A1 transcription to limit bile acid synthesis."},
  {src:"alaHeme",label:"Heme",target:"ALAS1",sign:-1,kind:"Feedback",arc:-0.48,source:"alas1Heme",text:"Free hepatic heme represses ALAS1 transcription, inhibits mitochondrial import and accelerates ALAS1 degradation."}
];

// Guide: the 16 core cross-pathway interconnections across the liver network.
const guide=[
  ["Glycolysis to the TCA cycle","Pyruvate crosses into the matrix via VDAC/MPC1–2, and PDH forms acetyl-CoA for citrate synthase — uniting carbohydrate breakdown with the TCA cycle.","PDH"],
  ["Citrate–pyruvate shuttle & NADPH","Excess matrix citrate exits via SLC25A1, ACLY supplies cytosolic acetyl-CoA for lipids, and malic enzyme (ME1) returns malate to pyruvate while generating NADPH.","ME1"],
  ["Glucose 6-phosphate branch point","One hub branches into glycolysis, glycogen storage, oxidative PPP, or ER hydrolysis (G6PC1) for blood glucose release.","G6PD"],
  ["Dietary fructose & galactose entry","Hepatic KHK phosphorylates fructose (bypassing PFK-1) and the Leloir pathway converts galactose into glucose 1-phosphate.","KHK"],
  ["Pentose phosphate pathway","The oxidative PPP supplies NADPH for fatty acid synthesis, HMG-CoA reduction, glutathione recycling and ribonucleotide reduction. Ribose 5-P supplies PRPP for nucleotide synthesis.","PRPS1"],
  ["Malonyl-CoA blocks CPT1","Fatty acid synthesis and β-oxidation are mutually exclusive: malonyl-CoA inhibits CPT1, preventing a futile synthesis/oxidation cycle.","CPT1"],
  ["Fat oxidation: TCA cycle or ketogenesis","β-Oxidation yields acetyl-CoA and NADH. During fasting, excess acetyl-CoA diverts via HMGCS2 into ketone bodies for brain and muscle.","HMGCS2"],
  ["Glycerol, TAG, phospholipids & bile","Adipose glycerol enters via hepatic GK → G3P → DHAP; DAG feeds both TAG and phosphatidylcholine (via CTP), while liver CYP7A1 disposes cholesterol into bile acids.","CYP7A1"],
  ["Amino acid carbon skeletons & heme","Alanine/serine yield pyruvate; glutamate yields α-KG; Val/Ile yield succinyl-CoA; Leu yields acetyl-CoA; Tyr yields fumarate; Gly + succinyl-CoA initiates heme (ALAS1).","ALAS1"],
  ["Malate–aspartate NADH shuttle","Cytosolic NADH is carried into hepatic mitochondria via MDH1, SLC25A11, MDH2, GOT2, Citrin (SLC25A13) and GOT1 — preserving full ATP yield.","GOT1"],
  ["Aspartate: nitrogen and carbon donor","Transamination of oxaloacetate makes aspartate, which supplies nitrogen to urea (ASS1), purines (PAICS/ADSS), pyrimidines (CAD) and asparagine (ASNS).","ASS1"],
  ["Fumarate links urea cycle & gluconeogenesis","ASL and ADSL release cytosolic fumarate; cytosolic fumarase (FH·c) converts it to malate for MDH1 → oxaloacetate → PEP.","FH·c"],
  ["Serine, one-carbon units & glutathione","3-PG yields serine → glycine + 5,10-methylene-THF (for purines & dTMP) and via transsulfuration yields cysteine → glutathione (GSH).","CBS / CTH"],
  ["Pyrimidine degradation feeds the TCA cycle","Unlike purines (excreted as urate), reductive degradation of dTMP yields β-aminoisobutyrate → methylmalonyl-CoA → succinyl-CoA.","DPYD / DPYS"],
  ["Membrane respiratory chain (I–IV)","Electrons from NADH (I), succinate (II), β-oxidation (ETF-QO) and DHODH converge on ubiquinone, powering Complexes I, III and IV to pump H⁺ into the IMS.","Complex I"],
  ["F₀F₁ ATP synthase & ANT/PᵢC export","Protons return through the inner-membrane F₀F₁ rotor to make matrix ATP; ANT exports ATP while PᵢC imports Pᵢ to power cytosolic biosynthesis.","ATP synthase"]
];

// Pathway zones: completely non-overlapping cytosolic boxes + spacious matrix sub-region outlines.
const zones=[
  {title:"Carbohydrate metabolism",color:"#79b6b0",rect:[-15.2,-5.4,-2.8,13.9],fill:true},
  {title:"Lipid metabolism",color:"#dca17e",rect:[-0.2,6.35,21.9,17.1],fill:true},
  {title:"Amino acid hub",color:"#d8b367",rect:[-7.4,-10.6,6.4,-7.9],fill:true,bottomLabel:true},
  {title:"Urea cycle (cytosol) & aromatics",color:"#d8b367",rect:[9.6,-15.0,21.8,-8.1],fill:true,bottomLabel:true},
  {title:"Purine metabolism",color:"#c493b2",rect:[-23.2,-14.4,-15.5,8.0],fill:true},
  {title:"Pyrimidine metabolism",color:"#c493b2",rect:[-15.2,-15.7,2.4,-10.8],fill:true},
  {title:"β-Oxidation (Cₙ → Cₙ₋₂ spiral)",color:"#dca17e",rect:[8.6,1.25,19.4,4.2],fill:false,small:true},
  {title:"Ketogenesis",color:"#dca17e",rect:[7.6,-0.5,19.4,0.95],fill:false,small:true},
  {title:"Urea cycle (matrix)",color:"#d8b367",rect:[10.6,-3.55,18.4,-0.85],fill:false,small:true,bottomLabel:true},
  {title:"Oxidative phosphorylation (Inner membrane complexes I–V)",color:"#a69acb",rect:[0.0,-7.05,20.8,-3.75],fill:false,small:true,bottomLabel:true}
];

// Overview sub-pathway titles drawn cleanly on the canvas (clickable via the Pathway selector too)
const pathwayCaptions=[
  {title:"Glycogen",           pos:[-11.5,12.55], color:"#4b8c86", filter:"Glycogen"},
  {title:"Glycolysis / Gluconeogenesis", pos:[-6.4,13.45], color:"#4b8c86", filter:"Glycolysis"},
  {title:"Pentose phosphate pathway",    pos:[-11.6,3.75], color:"#4b8c86", filter:"Pentose phosphate"},
  {title:"Serine · 1C · GSH",  pos:[-11.2,2.55],  color:"#9c7830", filter:"Serine"},
  {title:"Cholesterol & Bile", pos:[9.5,16.65],    color:"#a86a42", filter:"Cholesterol"},
  {title:"TAG & Phospholipids",pos:[8.2,14.45],    color:"#a86a42", filter:"Triacylglycerol"},
  {title:"Fatty acid synthesis",pos:[7.55,11.6],   color:"#a86a42", filter:"Fatty acid"},
  {title:"De novo purine synthesis", pos:[-19.2,7.1], color:"#8e5a7b", filter:"De novo purine"},
  {title:"Salvage & Urate",    pos:[-20.6,-13.9], color:"#8e5a7b", filter:"Purine"},
  {title:"De novo pyrimidine synthesis", pos:[-6.4,-11.15], color:"#8e5a7b", filter:"De novo pyrimidine"},
  {title:"dNTP & Degradation", pos:[-4.6,-15.4],  color:"#8e5a7b", filter:"Deoxyribonucleotide"}
];

const canvas = document.querySelector("#scene");
const ctx = canvas.getContext("2d");
const labels = document.querySelector("#labels");
const inspector = document.querySelector("#inspector");
const metric = document.querySelector("#zoomLevel");
const popup = document.querySelector("#selectionCard");
const popupTitle = document.querySelector("#popupTitle");
const connector = document.querySelector("#calloutLink");
const popupLeader = document.querySelector("#popupLeader");
const legend = document.querySelector("#legend");
const hormonePanel = document.querySelector("#hormonePanel");
const hormoneOptions = document.querySelector("#hormoneOptions");
const hormoneFeedback = document.querySelector("#hormoneFeedback");
const hormoneButtons = {};
const initial = {zoom:1,panX:0,panY:0};
const camera = {...initial}, target = {...initial};
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let width = 0, height = 0, scheduled = false, selection = null, activeGroup = null, gesture = null;
let points = {}, edges = [];
let detailsUserScale=1, detailsReferenceZoom=1;
let activeHormone=null;
const clamp = (v,min,max) => Math.min(max,Math.max(min,v));
const alpha = (start,end) => clamp((camera.zoom-start)/(end-start),0,1);

// Anatomical compartment annotations.
const anatomy = {
  mito:{name:"Mitochondrion",position:[5.1, 3.25, 0],anchor:[5.1, 2.68, 0],color:"#bd977b",text:"The outer membrane encloses the organelle. The inner membrane surrounds the matrix and folds inward to form cristae. The space between the membranes is the intermembrane space; cytosol lies outside the organelle."},
  outer:{name:"Outer membrane",position:[10.0, 2.65, 0],anchor:[9.32, 1.86, 0],color:"#c79578",text:"The outer mitochondrial membrane contains porins, including VDAC, which allow many small metabolites to reach the intermembrane space."},
  inner:{name:"Inner membrane / cristae",position:[9.15, -3.52, 0],anchor:[8.71, -2.06, 0],color:"#69a8aa",text:"The inner membrane separates matrix from intermembrane space. Its cristae increase membrane area. Transport across this membrane requires specific carriers. Succinate dehydrogenase is both a TCA enzyme and respiratory complex II."},
  ims:{name:"Intermembrane space",position:[7.4, 3.23, 0],anchor:[7.45, 2.57, 0],color:"#bba274",text:"This space lies between the outer and inner membranes and is continuous with the crista lumen through crista junctions. Protons accumulate on this side of the inner membrane during respiratory electron transport."},
  matrix:{name:"Matrix",position:[3.78, -0.67, 0],anchor:[3.78, -0.67, 0],color:"#819ac5",text:"The matrix contains pyruvate dehydrogenase, pyruvate carboxylase and the soluble enzymes of the citric acid cycle. Succinate dehydrogenase is located in the inner membrane."},
  cytosol:{name:"Cytosol",position:[-6.5, -3.55, 0],anchor:[-6.5, -3.55, 0],color:"#79b6b0",text:"All ten reactions of glycolysis occur in the cytosol. Most gluconeogenic reactions occur here as well; pyruvate carboxylase is mitochondrial and glucose-6-phosphatase acts in the ER lumen."}
};
// The matrix boundary is a single continuous path, including its crista invaginations.
const outerEnvelope = [
  ["M",-1.80,0],["C",-1.80,2.13,.05,2.85,2.90,2.68],
  ["C",5.10,2.54,7.20,2.96,9.10,1.96],["C",10.98,.97,10.80,-1.22,9.25,-2.26],
  ["C",7.40,-3.47,4.72,-3.02,2.20,-3.03],["C",-.30,-3.03,-1.80,-2.04,-1.80,0],["Z"]
];
const innerEnvelope = [
  ["M",-1.35,0],["C",-1.35,1.79,.10,2.39,2.89,2.26],["C",3.35,2.24,3.67,2.24,3.88,2.24],
  ["C",4.06,2.24,4.08,1.88,4.08,.92],["C",4.08,.23,4.46,.23,4.46,.92],["C",4.46,1.88,4.48,2.27,4.68,2.27],
  ["C",5.12,2.29,5.45,2.31,5.64,2.31],["C",5.84,2.31,5.83,1.82,5.83,.54],
  ["C",5.83,-.05,6.23,-.05,6.23,.54],["C",6.23,1.82,6.22,2.33,6.43,2.33],
  ["C",6.84,2.33,7.17,2.30,7.39,2.27],["C",7.59,2.24,7.55,1.76,7.55,.96],
  ["C",7.55,.35,7.92,.35,7.92,.96],["C",7.92,1.76,7.91,2.18,8.10,2.10],
  ["C",10.57,1.39,10.80,-.88,8.88,-1.98],["C",8.58,-2.15,8.35,-2.25,8.12,-2.30],
  ["C",7.94,-2.34,7.96,-1.89,7.96,-1.11],["C",7.96,-.56,7.58,-.56,7.58,-1.11],
  ["C",7.58,-1.89,7.61,-2.38,7.41,-2.41],["C",6.96,-2.49,6.67,-2.52,6.46,-2.52],
  ["C",6.24,-2.52,6.28,-1.99,6.28,-.77],["C",6.28,-.17,5.87,-.17,5.87,-.77],
  ["C",5.87,-1.99,5.90,-2.54,5.70,-2.54],["C",5.27,-2.54,4.92,-2.54,4.71,-2.54],
  ["C",4.49,-2.54,4.54,-2.06,4.54,-1.40],["C",4.54,-.81,4.16,-.81,4.16,-1.40],
  ["C",4.16,-2.06,4.19,-2.56,3.98,-2.56],["C",3.39,-2.56,2.83,-2.57,2.19,-2.57],
  ["C",-.04,-2.57,-1.35,-1.83,-1.35,0],["Z"]
];
// Cutaway surfaces share a top-left light source. Positions are still in map coordinates.
const membranePalettes = {
  blood: ["#fffaf9","#fcf0ed","#f8e4e1","#ce9995","#f5d3ce","#b47b76"],
  cell: ["#ffffff","#fafbf9","#edf4f1","#a0b8b2","#e5efeb","#849d98"],
  wall: ["#fbfefa","#f3f9f1","#e2efe5","#a0b9a4","#e5f2e0","#7b9b83"],
  outer: ["#fffdf8","#fff3e7","#f7dbc1","#d49b7b","#fcd5b5","#ac7459"],
  inner: ["#fffdfa","#fdf0e7","#f4d5ca","#c28a80","#eba896","#a4665c"],
  chloro: ["#f9fff9","#eff8f2","#d8eddd","#87ae92","#b9ddbf","#6e987b"],
  stroma: ["#fafffb","#f3faf5","#dff0e7","#83ab96","#bce1cf","#668f7b"],
  thylakoid: ["#eaf8ef","#dcefe5","#b9ddcc","#659b89","#a9dac0","#4f8375"],
  vesicle: ["#fffdf7","#fcf2dc","#f2d9ac","#be9d6d","#f5dbad","#a98046"],
  reticulum: ["#fdfbff","#f4eff9","#e2d8ef","#aa94bb","#e1cfee","#8f77a2"],
  oil: ["#fffdf3","#ffe7ac","#edb967","#c9984b","#ffdf99","#b47d33"]
};

function paintMembrane(trace, a, b, palette, thickness) {
  const [light,base,shade,rim,gloss,depth] = membranePalettes[palette];
  // Keep relief proportional when zooming out so close boundaries stay distinct.
  const {scale,scaleX}=mapFrame();
  thickness=Math.min(thickness,Math.min(scale,scaleX)*camera.zoom*.24);
  const fill = ctx.createRadialGradient(
    a.x+(b.x-a.x)*.35,a.y+(b.y-a.y)*.24,0,
    a.x+(b.x-a.x)*.42,a.y+(b.y-a.y)*.35,Math.hypot(b.x-a.x,b.y-a.y)*.74);
  fill.addColorStop(0,light);
  fill.addColorStop(.58,base);
  fill.addColorStop(1,shade);
  ctx.save();
  ctx.lineJoin="round";ctx.lineCap="round";
  ctx.setLineDash([]);
  trace();
  ctx.fillStyle=fill;ctx.fill();

  // A lower lip, a broad colored face, then a thin displaced reflection.
  ctx.strokeStyle=depth+"38";ctx.lineWidth=thickness*1.7;ctx.stroke();
  const bevel=ctx.createLinearGradient(a.x,a.y,b.x,b.y);
  bevel.addColorStop(0,gloss);bevel.addColorStop(.42,rim);
  bevel.addColorStop(.68,gloss);bevel.addColorStop(1,depth);
  ctx.strokeStyle=bevel;ctx.lineWidth=thickness;ctx.stroke();
  ctx.strokeStyle=gloss;ctx.lineWidth=thickness*.74;ctx.stroke();
  ctx.save();
  ctx.translate(-thickness*.11,-thickness*.18);
  trace();
  ctx.strokeStyle="#ffffffcf";ctx.lineWidth=Math.max(.45,thickness*.24);ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function roundedMembrane(a,b,palette,radius,thickness) {
  const w=b.x-a.x,h=b.y-a.y;
  paintMembrane(()=>{
    ctx.beginPath();
    if(palette==="oil")ctx.ellipse(a.x+w/2,a.y+h/2,w/2,h/2,0,0,Math.PI*2);
    else ctx.roundRect(a.x,a.y,w,h,radius);
  },a,b,palette,thickness);
}

function organicEnvelope(a,b,palette,thickness) {
  // The slight asymmetry reads as a membrane section at full map scale.
  const x=u=>a.x+(b.x-a.x)*u, y=v=>a.y+(b.y-a.y)*v;
  paintMembrane(()=>{
    ctx.beginPath();
    ctx.moveTo(x(.05),y(.17));
    ctx.bezierCurveTo(x(.15),y(-.028),x(.34),y(-.01),x(.51),y(.018));
    ctx.bezierCurveTo(x(.70),y(.044),x(.87),y(-.041),x(.955),y(.145));
    ctx.bezierCurveTo(x(1.029),y(.307),x(1.021),y(.774),x(.982),y(.885));
    ctx.bezierCurveTo(x(.944),y(1.038),x(.70),y(.988),x(.515),y(.989));
    ctx.bezierCurveTo(x(.32),y(.99),x(.091),y(1.056),x(.031),y(.882));
    ctx.bezierCurveTo(x(-.012),y(.711),x(-.017),y(.331),x(.05),y(.17));
    ctx.closePath();
  },a,b,palette,thickness);
}

// Captions are descriptive landmarks. Clear space for them without covering metabolites.
function mapCaption(text,x,y,size) {
  if(mapFrame().scale*camera.zoom<12)return;
  const w=ctx.measureText(text).width;
  const left=ctx.textAlign==="left" ? x : x-w/2;
  const top=ctx.textBaseline==="top" ? y : y-size/2;
  const box={left,right:left+w,top,bottom:top+size};
  if(!Object.values(nodeBoxes).some(node=>boxesTouch(box,node,2)))ctx.fillText(text,x,y);
}

function drawCellSurface(leftEdge) {
  const {bounds,scale} = mapFrame();
  const zoom = scale*camera.zoom;
  const a = project([leftEdge ?? bounds.x-bounds.width/2-1.75,bounds.y+bounds.height/2+1.16]);
  const b = project([bounds.x+bounds.width/2+1.75,bounds.y-bounds.height/2-1.15]);
  const w=b.x-a.x,h=b.y-a.y;
  const plant = ["plantLeaf","plantSeed","camLeaf"].includes(activeSceneId);
  const x=u=>a.x+u*w,y=v=>a.y+v*h;
  paintMembrane(()=>{
    const r=Math.min(h*.126,zoom*(plant ? 2 : 3.5));
    ctx.beginPath();
    ctx.moveTo(a.x+r,a.y);
    ctx.bezierCurveTo(x(.32),y(-.024),x(.67),y(.015),b.x-r,a.y);
    ctx.quadraticCurveTo(b.x,a.y,b.x,a.y+r);
    ctx.bezierCurveTo(x(1.014),y(.34),x(.994),y(.69),b.x,b.y-r);
    ctx.quadraticCurveTo(b.x,b.y,b.x-r,b.y);
    ctx.bezierCurveTo(x(.69),y(1.013),x(.34),y(.983),a.x+r,b.y);
    ctx.quadraticCurveTo(a.x,b.y,a.x,b.y-r);
    ctx.bezierCurveTo(x(-.006),y(.68),x(-.015),y(.35),a.x,a.y+r);
    ctx.quadraticCurveTo(a.x,a.y,a.x+r,a.y);ctx.closePath();
  },a,b,plant ? "wall" : "cell",Math.max(2.2,zoom*.18));
}

function chloroplastEnvelope(left, top, right, bottom, scale) {
  const gap=.45;
  roundedMembrane(project([left,top]),project([right,bottom]),"chloro",scale*1.03,scale*.16);
  roundedMembrane(project([left+gap,top-gap]),project([right-gap,bottom+gap]),"stroma",scale*.65,scale*.09);
}

function matrixRim(a,b,scale) {
  // Small apical cristae leave the lower respiratory membrane on its existing coordinates.
  const w=b.x-a.x,h=b.y-a.y;
  const x=u=>a.x+w*u,y=v=>a.y+h*v;
  paintMembrane(()=>{
    ctx.beginPath();
    ctx.moveTo(x(.12),y(.024));
    ctx.bezierCurveTo(x(.19),y(0),x(.22),y(0),x(.29),y(0));
    for (const [left,right] of [[.30,.425],[.62,.735]]) {
      ctx.lineTo(x(left),y(0));
      ctx.bezierCurveTo(x(left+.044),y(0),x(left+.015),y(.12),x((left+right)/2),y(.135));
      ctx.bezierCurveTo(x(right-.014),y(.138),x(right-.046),y(0),x(right),y(0));
    }
    ctx.bezierCurveTo(x(.95),y(0),x(.998),y(.028),x(1),y(.23));
    ctx.bezierCurveTo(x(1.009),y(.52),x(.995),y(.76),x(.984),y(.84));
    ctx.quadraticCurveTo(x(.98),y(1),x(.855),y(1));
    ctx.lineTo(x(.135),y(1));
    ctx.bezierCurveTo(x(.013),y(1),x(0),y(.96),x(0),y(.76));
    ctx.bezierCurveTo(x(-.003),y(.44),x(-.029),y(.072),x(.12),y(.024));
    ctx.closePath();
  },a,b,"inner",Math.max(3.2,scale*.205));
}

function drawGranum(a,b,scale) {
  // Layered lamellae at the end of the larger thylakoid cutaway.
  const w=b.x-a.x,h=b.y-a.y;
  for(let layer=0;layer<3;layer++) {
    const y=a.y-h*.45+layer*h*.15;
    roundedMembrane({x:a.x+w*.005,y},{x:a.x+w*.135,y:y+h*.26},
      "thylakoid",h*.13,Math.max(.85,scale*.055));
  }
}

// Cache successively smaller projections so that fine ribbons stay smooth
// at overview scale instead of flickering as the map moves across pixels.
const proteinPyramids=new WeakMap();
function proteinThumbnail(image,screenSize) {
  const pixels=Math.max(12,screenSize*canvas.width/width);
  let source=image;
  while(Math.max(source.width,source.height)>=2*pixels) {
    let smaller=proteinPyramids.get(source);
    if(!smaller) {
      smaller=document.createElement("canvas");
      smaller.width=Math.max(1,Math.round(source.width/2));
      smaller.height=Math.max(1,Math.round(source.height/2));
      const g=smaller.getContext("2d");
      g.imageSmoothingQuality="high";
      g.drawImage(source,0,0,smaller.width,smaller.height);
      proteinPyramids.set(source,smaller);
    }
    source=smaller;
  }
  return source;
}
// Display sizes keep the individual complexes readable on a schematic membrane.
const proteinSizes = {L:2.18,peri:1.44,dimer:1.70,trans:1.35,atp:1.99,barrel:1.21,psii:2.32,psi:2.01};
let proteinHits=[];
function drawMembraneProteins(list, groupsShown, size=1) {
  const scale=mapFrame().scale*camera.zoom;
  const s=scale*size;
  for(const c of list) {
    const index=reactions.findIndex(r=>r.code===c.code);
    if(index<0)continue;
    const key=c.code+"/"+c.label;
    const picked=selection?.type==="reaction" && selection.id===index && (!selection.protein || selection.protein===key);
    const p=project([c.x,c.y]),r=reactions[index];
    const kind=c.kind==="ps" ? c.label==="PSII" ? "psii" : "psi" : c.kind;
    const surface=membraneProteinSurface(r,c.label);
    const muted=!picked && ((guidedHighlight && !guidedHighlight.codes.has(r.code)) ||
      (activeGroup && !groupsShown.includes(activeGroup)) || (activePathway && !matchesPathway(r)));
    const angle=c.angle||0;
    ctx.save();
    ctx.globalAlpha=muted ? .32 : 1;
    ctx.translate(p.x,p.y);
    ctx.rotate(angle);
    const hit={p,index,key,angle};
    let labelX=0,labelY=0;
    if (surface) {
      const graphicScale=s*proteinSizes[kind]/Math.max(surface.w,surface.h);
      const w=surface.w*graphicScale,h=surface.h*graphicScale;
      const x=-w*surface.x,y=-h*surface.y;
      ctx.save();
      ctx.shadowColor=picked ? "#a06123a0" : "#30345240";
      ctx.shadowBlur=picked ? 6 : 2.5;
      ctx.shadowOffsetY=picked ? 0 : 1.2;
      ctx.drawImage(proteinThumbnail(surface.image,Math.max(w,h)),x,y,w,h);
      ctx.restore();
      hit.surface={x,y,w,h,mask:surface.mask};
      const u=kind==="L" ? .24 : .5, v=kind==="atp" ? .25 : kind==="L" ? .38 : .48;
      labelX=x+u*w; labelY=y+v*h;
    } else {
      // A schematic marker for an entry with no stored coordinate projection.
      const radius=s*.44;
      ctx.beginPath();
      ctx.moveTo(0,-radius);
      ctx.lineTo(radius,0);ctx.lineTo(0,radius);ctx.lineTo(-radius,0);
      ctx.closePath();
      ctx.fillStyle=c.fill;ctx.strokeStyle=picked ? "#a56c35" : c.stroke;ctx.lineWidth=1.2;
      ctx.fill();ctx.stroke();
      hit.radius=radius;
    }
    proteinHits.push(hit);
    const font=clamp(s*.29,7,15);
    const cos=Math.cos(angle),sin=Math.sin(angle);
    const textX=labelX*cos-labelY*sin,textY=labelX*sin+labelY*cos;
    ctx.rotate(-angle);
    ctx.font=`700 ${font}px Arial,sans-serif`;
    ctx.textAlign="center";ctx.textBaseline="middle";ctx.lineJoin="round";
    ctx.strokeStyle="#fffaf3c9";ctx.lineWidth=1.8;ctx.fillStyle=picked ? "#784017" : "#332d43";
    if(s>=9){ctx.strokeText(c.label,textX,textY);ctx.fillText(c.label,textX,textY);}
    ctx.restore();
    if(c.hPump && scale>=10) {
      const x=p.x+s*(kind==="L" ? 1.08 : .86);
      const a={x,y:p.y-s*.66},b={x,y:p.y+s*.79};
      const color=c.hDir==="up" ? "#468b78" : "#866d9c";
      arrow(c.hDir==="up" ? [b,a] : [a,b],0,color,muted ? .22 : .82,1.15,[2.6,2.6]);
      if(scale>=24) {
        ctx.save();ctx.font=`600 ${clamp(s*.22,8,12)}px Arial`;
        ctx.textAlign="left";ctx.textBaseline="middle";ctx.fillStyle=color;
        ctx.globalAlpha=muted ? .36 : 1;
        ctx.fillText(c.hPump,x+3,b.y-1);ctx.restore();
      }
    }
  }
}

// Use the same rotated projection for label placement and the structure card.
function proteinBounds(hit,padding=0) {
  const anchor=hit.p;
  const bounds=nameBox(anchor,0,0);
  const {x,y,w,h}=hit.surface;
  const cos=Math.cos(hit.angle),sin=Math.sin(hit.angle);
  for(const u of [x,x+w])for(const v of [y,y+h]){
    const px=anchor.x+u*cos-v*sin,py=anchor.y+u*sin+v*cos;
    bounds.left=Math.min(bounds.left,px-padding);
    bounds.right=Math.max(bounds.right,px+padding);
    bounds.top=Math.min(bounds.top,py-padding);
    bounds.bottom=Math.max(bounds.bottom,py+padding);
  }
  return bounds;
}

function proteinPopupBounds(anchor,key) {
  const hit=key && proteinHits.find(item=>item.key===key);
  const bounds=nameBox(anchor,36,36);
  if(!hit?.surface)return bounds;
  const model=proteinBounds(hit,10);
  return {left:Math.min(bounds.left,model.left),right:Math.max(bounds.right,model.right),
    top:Math.min(bounds.top,model.top),bottom:Math.max(bounds.bottom,model.bottom)};
}

function hitMembraneProtein(x,y) {
  for(const hit of proteinHits) {
    const {p,angle,surface,radius}=hit;
    const dx=x-p.x,dy=y-p.y,cos=Math.cos(angle),sin=Math.sin(angle);
    const u=dx*cos+dy*sin,v=-dx*sin+dy*cos;
    if(!surface) {
      if(Math.abs(u)+Math.abs(v)<=radius+2) return hit;
      continue;
    }
    const col=Math.floor(16*(u-surface.x)/surface.w);
    const row=Math.floor(16*(v-surface.y)/surface.h);
    if(col>=0 && col<16 && row>=0 && row<16 && (surface.mask[row] & (1<<col))) return hit;
  }
  return null;
}

// ===== Expansion: enlarged mitochondrion geometry & transmembrane OXPHOS complexes =====
const ER_BOX=[-5.0,10.55,-0.20,13.65];

// Outer mitochondrial membrane: spacious capsule spanning x in [-2.25, 22.7], y in [-7.4, 5.5]
outerEnvelope.splice(0,outerEnvelope.length,
  ["M",-2.25,-0.9],
  ["C",-2.25,3.7,0.2,5.5,6.2,5.5],
  ["C",12.5,5.5,18.2,5.55,20.4,4.2],
  ["C",23.0,2.95,23.0,-4.75,20.85,-6.42],
  ["C",18.2,-7.45,11.6,-7.4,5.4,-7.4],
  ["C",-0.3,-7.4,-2.25,-5.3,-2.25,-0.9],["Z"]
);

// Inner mitochondrial membrane: roomy matrix with clean cristae & a wide horizontal bottom bilayer at y = -5.6 for OXPHOS proteins
innerEnvelope.splice(0,innerEnvelope.length,
  ["M",-1.55,-0.9],
  ["C",-1.55,3.0,0.4,4.55,5.4,4.55],
  // Top crista (clean corridor between TCA cycle on left and β-oxidation on right)
  ["C",6.2,4.55,6.3,4.2,6.3,2.35],
  ["C",6.3,1.55,7.05,1.55,7.05,2.35],
  ["C",7.05,4.2,7.15,4.55,8.0,4.55],
  // Top-right wall above β-oxidation
  ["C",12.6,4.55,17.4,4.6,19.4,3.85],
  ["C",20.95,3.25,21.25,2.05,21.25,1.25],
  // Right crista 1
  ["C",21.25,0.85,20.6,0.85,19.95,0.85],
  ["C",19.35,0.85,19.35,0.3,19.95,0.3],
  ["C",20.6,0.3,21.25,0.3,21.25,-0.15],
  // Right crista 2
  ["C",21.25,-1.25,21.25,-1.7,21.25,-2.05],
  ["C",21.25,-2.45,20.6,-2.45,19.95,-2.45],
  ["C",19.35,-2.45,19.35,-3.0,19.95,-3.0],
  ["C",20.6,-3.0,21.25,-3.0,21.25,-3.55],
  // Bottom-right curve into the wide horizontal OXPHOS membrane strip at y = -5.6
  ["C",21.25,-4.9,20.5,-5.6,18.9,-5.6],
  ["C",14.0,-5.6,6.0,-5.6,0.9,-5.6],
  // Bottom-left curve back up
  ["C",-0.85,-5.6,-1.55,-4.1,-1.55,-0.9],["Z"]
);

// Transmembrane OXPHOS protein complexes embedded along the inner mitochondrial membrane (y = -5.6)
const oxphosComplexes = [
  {code:"Complex I",   label:"I",      sub:"NADH DH",  x:1.85, y:-5.6, kind:"L",     hPump:"4H⁺", hDir:"down", fill:"#dfd9f3", stroke:"#7868ad"},
  {code:"Complex II",  label:"II",     sub:"SDH",      x:4.8,  y:-5.35,kind:"peri",  hPump:null,  hDir:null,   fill:"#d8e4f5", stroke:"#5d7ead"},
  {code:"Complex III", label:"III",    sub:"Cyt bc₁",  x:9.8,  y:-5.6, kind:"dimer", hPump:"4H⁺", hDir:"down", fill:"#dfd9f3", stroke:"#7868ad"},
  {code:"Complex IV",  label:"IV",     sub:"Cyt ox",   x:14.2, y:-5.6, kind:"trans", hPump:"2H⁺", hDir:"down", fill:"#dfd9f3", stroke:"#7868ad"},
  {code:"ATP synthase",label:"V",      sub:"F₀F₁ ATP", x:17.6, y:-5.6, kind:"atp",   hPump:"H⁺",  hDir:"up",   fill:"#d6efe6", stroke:"#468f7c"},
  {code:"ANT",         label:"ANT",    sub:"PᵢC",      x:20.1, y:-5.4, kind:"barrel",hPump:null,  hDir:null,   fill:"#ece5f7", stroke:"#7c6ea8"}
];

const liverCarriers = [
  {code:"VDAC",label:"VDAC",x:-2.11,y:.35,angle:1.25,kind:"barrel",fill:"#d1e8e8",stroke:"#549090",group:"carb"},
  {code:"MPC1/2",label:"MPC",x:-1.37,y:.72,angle:1.25,kind:"trans",fill:"#dfecfa",stroke:"#6d92aa",group:"carb"},
  {code:"SLC25A1",label:"CIC",x:2.52,y:4.30,kind:"barrel",fill:"#f3dfc7",stroke:"#b28163",group:"lipid"},
  {code:"CACT",label:"CACT",x:17.38,y:4.23,angle:-.2,kind:"barrel",fill:"#f4dfcb",stroke:"#af846a",group:"lipid"},
  {code:"SLC37A4",label:"G6PT",x:-5,y:11.18,angle:Math.PI/2,kind:"barrel",fill:"#e8d9f5",stroke:"#997db3",group:"carb"}
];

function drawLiverOrganelles() {
  const scale=mapFrame().scale*camera.zoom;
  drawZones(false);
  paintMembrane(()=>traceDiagram(outerEnvelope),project([-2.25,5.52]),project([22.7,-7.4]),
    "outer",Math.max(2.9,scale*.25));
  paintMembrane(()=>traceDiagram(innerEnvelope),project([-1.55,4.58]),project([21.25,-5.6]),
    "inner",Math.max(2.6,scale*.20));
  const erLeft=project([ER_BOX[0],ER_BOX[3]]),erRight=project([ER_BOX[2],ER_BOX[1]]);
  roundedMembrane(erLeft,erRight,"reticulum",scale*.48,Math.max(1.8,scale*.105));
  drawZones(true);
  ctx.save();
  ctx.font=`italic 600 ${clamp(scale*.31,9,16)}px Arial,sans-serif`;
  ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillStyle="#785765";
  const erLabel=project([-1.14,13.02]);mapCaption("ER lumen",erLabel.x,erLabel.y,clamp(scale*.31,9,16));
  ctx.fillStyle="#867079";
  const cycleLabel=project([2.38,.29]);mapCaption("Citric acid cycle",cycleLabel.x,cycleLabel.y,clamp(scale*.31,9,16));
  ctx.restore();
  drawMembraneProteins(oxphosComplexes,["energy","core"]);
  for(const c of liverCarriers)drawMembraneProteins([c],[c.group],.57);
}

Object.assign(anatomy,{
  mito:{...anatomy.mito,position:[25.0,4.0,0],anchor:[21.1,3.3,0],text:"The outer membrane encloses the organelle. The inner membrane surrounds the spacious matrix and folds inward to form cristae. Embedded along the lower inner membrane are the respiratory chain complexes (I–IV), rotary F₀F₁ ATP synthase (V), and ANT/PᵢC carriers."},
  outer:{...anatomy.outer,position:[25.0,0.8,0],anchor:[22.21,0.6,0]},
  inner:{...anatomy.inner,position:[25.0,-2.4,0],anchor:[21.25,-2.2,0],text:"The inner membrane separates matrix from intermembrane space. Its cristae expand surface area and house Complexes I–IV, rotary F₀F₁ ATP synthase (Complex V), carnitine translocase (CACT), ANT/PᵢC, and pyrimidine DHODH."},
  ims:{...anatomy.ims,position:[25.0,-6.2,0],anchor:[20.5,-6.4,0],text:"The space between outer and inner membranes. Protons pumped by Complexes I, III and IV accumulate here to establish the proton-motive force (Δp), cytochrome c shuttles electrons from Complex III to IV, and palmitoylcarnitine crosses here."},
  matrix:{...anatomy.matrix,position:[4.9,3.7,0],anchor:[4.9,3.7,0],text:"The matrix houses pyruvate dehydrogenase, pyruvate carboxylase, the soluble TCA cycle enzymes, heme initiation (ALAS1), the β-oxidation spiral, ketogenesis, CPS1/OTC of the urea cycle, glutamate dehydrogenase and propionyl-CoA carboxylase."},
  cytosol:{...anatomy.cytosol,position:[-10.6,-3.8,0],anchor:[-10.6,-3.8,0],text:"The cytosol holds glycolysis, dietary fructose/galactose entry, gluconeogenesis, glycogen metabolism, the pentose phosphate pathway, malic enzyme, fatty acid/TAG/phospholipid/cholesterol/bile acid synthesis, de novo/salvage/degradative nucleotide pathways, glutathione synthesis, and the cytosolic half of the urea cycle."}
});

function boundsExtras() {
  if (typeof currentScene === "function" && currentScene().boundsExtras) return currentScene().boundsExtras();
  return [[ER_BOX[0],ER_BOX[1]],[ER_BOX[2],ER_BOX[3]],...zones.flatMap(z=>[[z.rect[0],z.rect[1]],[z.rect[2],z.rect[3]]])];
}
function drawZones(small) {
  const scale=mapFrame().scale*camera.zoom;
  ctx.save();
  for(const z of zones.filter(item=>!!item.small===small)) {
    const a=project([z.rect[0],z.rect[3]]),b=project([z.rect[2],z.rect[1]]);
    ctx.beginPath();ctx.roundRect(a.x,a.y,b.x-a.x,b.y-a.y,scale*.28);
    if(z.fill) {
      ctx.fillStyle=z.color+"0e";ctx.fill();ctx.strokeStyle=z.color+"48";ctx.lineWidth=1;ctx.stroke();
    } else {
      ctx.setLineDash([3,4]);ctx.strokeStyle=z.color+"89";ctx.lineWidth=.95;ctx.stroke();ctx.setLineDash([]);
    }
    const size=clamp(scale*(small ? .20 : .32),9,small ? 13.5 : 23);
    ctx.font=`${small ? "italic " : "600 "}${size}px Arial`;ctx.textAlign="left";ctx.textBaseline="top";
    ctx.fillStyle=small ? "#6e7e8f" : z.color.replace(/^#(..)(..)(..)$/,(m,r,g,bl)=>`rgb(${Math.round(parseInt(r,16)*.60)},${Math.round(parseInt(g,16)*.60)},${Math.round(parseInt(bl,16)*.60)})`);
    ctx.globalAlpha=small ? .92 : .80;
    const padX=Math.max(6,scale*.16), padY=Math.max(4,scale*.12);
    mapCaption(z.title,a.x+padX,z.bottomLabel ? b.y-size-padY : a.y+padY,size);
    ctx.globalAlpha=1;
  }
  if(!small && typeof pathwayCaptions!=="undefined") {
    const capSize=clamp(scale*.22,9.5,14.5);
    ctx.font=`italic 600 ${capSize}px Arial`;
    ctx.textAlign="center"; ctx.textBaseline="middle";
    for(const cap of pathwayCaptions) {
      const p=project(cap.pos);
      const isFocused=activePathway && cap.filter===activePathway;
      ctx.fillStyle=cap.color;
      ctx.globalAlpha=activePathway ? (isFocused ? .98 : .24) : .72;
      mapCaption(cap.title,p.x,p.y,capSize);
    }
    ctx.globalAlpha=1;
  }
  ctx.restore();
}

function traceDiagram(commands) {
  ctx.beginPath();
  for(const [kind,...coordinates] of commands) {
    const p=[];
    for(let i=0;i<coordinates.length;i+=2)p.push(project([coordinates[i],coordinates[i+1]]));
    if(kind==="M")ctx.moveTo(p[0].x,p[0].y);
    else if(kind==="C")ctx.bezierCurveTo(p[0].x,p[0].y,p[1].x,p[1].y,p[2].x,p[2].y);
    else ctx.closePath();
  }
}
function drawOrganelle() {
  proteinHits=[];
  if(activeSceneId!=="c4Leaf" && !currentScene().ownBoundary)drawCellSurface(currentScene().cellLeft);
  if(currentScene().drawOrganelle){currentScene().drawOrganelle();return;}
  drawLiverOrganelles();
}

function selectionPoint() {
  if(!selection)return null;
  if(selection.type==="compartment")return project(anatomy[selection.id].anchor);
  if(selection.protein) {
    const hit=proteinHits.find(item=>item.key===selection.protein);
    if(hit)return hit.p;
  }
  return selection.type==="node" ? points[selection.id] : edges[selection.id]?.center;
}

let mapBounds=null;
function contentBounds() {
  if(mapBounds)return mapBounds;
  const coordinates=[
    ...Object.values(nodes).map(node=>node.position),
    ...Object.values(anatomy).flatMap(part=>[part.position,part.anchor]),
    ...boundsExtras()
  ];
  for(const commands of [outerEnvelope,innerEnvelope]) {
    for(const [, ...values] of commands) {
      for(let i=0;i<values.length;i+=2)coordinates.push([values[i],values[i+1]]);
    }
  }
  for(const r of reactions) {
    const control=reactionControl(r);
    if(control)coordinates.push(control);
  }
  const xs=coordinates.map(p=>p[0]),ys=coordinates.map(p=>p[1]);
  const left=Math.min(...xs),right=Math.max(...xs),bottom=Math.min(...ys),top=Math.max(...ys);
  mapBounds={x:(left+right)/2,y:(top+bottom)/2,width:Math.max(.01,right-left),height:Math.max(.01,top-bottom)};
  return mapBounds;
}
// Every screen uses the same diagram coordinates. Fit and zoom transform the
// whole drawing, including the label rectangles used to trim reaction arrows.
function mapFrame() {
  const bounds=contentBounds();
  const top=controlsBottom()+(height<500 ? 36 : 50);
  const availableHeight=Math.max(40,height-top-(height<500 ? 36 : 53));
  const stretch=activeSceneId==="liver" ? 1.52 : 1.26;
  const scale=Math.min(Math.max(40,width-18)/((bounds.width+4.9)*stretch),
    availableHeight/(bounds.height+3.3));
  return {x:width/2,y:top+availableHeight/2,bounds,scale,scaleX:stretch*scale};
}
function project([x,y],frame=mapFrame(),view=camera) {
  return {x:frame.x+view.panX+(x-frame.bounds.x)*frame.scaleX*view.zoom,
    y:frame.y+view.panY-(y-frame.bounds.y)*frame.scale*view.zoom,z:0};
}

function line(a,b,color,lineWidth=1,dash=[]) {
  ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
  ctx.strokeStyle=color; ctx.lineWidth=lineWidth; ctx.setLineDash(dash); ctx.stroke();
  ctx.setLineDash([]);
}
function circle(p,r,color) {
  ctx.beginPath(); ctx.arc(p.x,p.y,r,0,Math.PI*2); ctx.fillStyle=color; ctx.fill();
}
function arrow(path,offset,color,opacity,weight,dash=[],open=false,reverse=false) {
  if(path.length<2)return;
  const first=path[0],last=path[path.length-1];
  const span=Math.hypot(last.x-first.x,last.y-first.y);
  if (span<.1) return;
  const lane=Math.sign(offset)*Math.min(Math.abs(offset)*mapFrame().scale*camera.zoom/24,span*.17,7);
  const shifted=path.map((p,i)=>{
    const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
    const len=Math.hypot(b.x-a.x,b.y-a.y)||1;
    return {x:p.x-(b.y-a.y)/len*lane,y:p.y+(b.x-a.x)/len*lane};
  });
  ctx.save();
  ctx.globalAlpha=opacity;ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=weight;
  ctx.setLineDash(dash);ctx.beginPath();
  ctx.moveTo(shifted[0].x,shifted[0].y);
  for(const p of shifted.slice(1))ctx.lineTo(p.x,p.y);
  ctx.stroke();
  ctx.setLineDash([]);
  const head=(tip,near)=>{
    const len=Math.hypot(tip.x-near.x,tip.y-near.y)||1;
    const dx=(tip.x-near.x)/len,dy=(tip.y-near.y)/len;
    const size=Math.min(open ? 5.2 : 4.5+1.2*alpha(1.15,1.7),span*.52);
    ctx.beginPath();
    ctx.moveTo(tip.x-dx*size-dy*size*.48,tip.y-dy*size+dx*size*.48);
    ctx.lineTo(tip.x,tip.y);
    ctx.lineTo(tip.x-dx*size+dy*size*.48,tip.y-dy*size-dx*size*.48);
    if(open)ctx.stroke();
    else {ctx.closePath();ctx.fill();}
  };
  head(shifted.at(-1),shifted.at(-2));
  if(reverse)head(shifted[0],shifted[1]);
  ctx.restore();
}
function reactionControl(r) {
  if(!r.bend && !r.site)return null;
  const a=nodes[r.from].position,b=nodes[r.to].position;
  const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy)||1;
  return r.site ? [2*r.site[0]-(a[0]+b[0])/2,2*r.site[1]-(a[1]+b[1])/2,0]
    : [(a[0]+b[0])/2-dy/length*r.bend*2,(a[1]+b[1])/2+dx/length*r.bend*2,0];
}
function reactionPath(r) {
  const a=points[r.from],b=points[r.to],control=reactionControl(r);
  if(!control)return [a,b];
  const c=project(control);
  return Array.from({length:25},(_,i)=>{
    const t=i/24,u=1-t;
    return {x:u*u*a.x+2*u*t*c.x+t*t*b.x,y:u*u*a.y+2*u*t*c.y+t*t*b.y};
  });
}

function regulationFor(r,hormone=activeHormone) {
  return hormones[hormone]?.effects[r.regulationKey || r.code] || null;
}
function edgeAppearance(r,i) {
  const effect=regulationFor(r);
  const picked=selection?.type==="reaction" && selection.id===i;
  if(fuel)return fuelEdge(r,picked);
  if(guidedHighlight) {
    const featured=guidedHighlight.codes.has(r.code);
    return {effect:null,picked,opacity:featured || picked ? .98 : .12,weight:featured ? 2.9 : picked ? 3 : 1.2,
      dash:r.multi && !r.transport ? [9,3,2,3] : []};
  }
  const related=activeGroup && reactionGroups(r).has(activeGroup);
  const focused=(!activeGroup || related || picked) && (!activePathway || matchesPathway(r) || picked) && (!layers.cross || isCross(r) || picked);
  const regFocus=layers.reg && !activeHormone; const opacity=focused ? (effect ? .96 : (activeHormone || (regFocus && !regulatedRxnSet.has(i))) && !picked ? .30 : .90) : .15;
  const weight=effect ? (effect.direction>0 ? (picked ? 4.2 : 3.2) : (picked ? 1.45 : .95)) : (picked ? 3.2 : 1.35);
  return {effect,picked,opacity:layers.cross && isCross(r) && focused ? Math.max(opacity,.96) : opacity,weight:weight*(layers.cross && isCross(r) ? 1.85 : 1),dash:effect?.direction<0 ? [4,4] : (r.multi && !r.transport ? [9,3,2,3] : [])};
}
function drawEdge(r,i) {
  const {center,path,satellites} = edges[i];
  const color = edgeColor(r);
  const {effect,picked,opacity,weight,dash}=edgeAppearance(r,i);
  if (r.transport) {
    ctx.globalAlpha=opacity;
    arrow(path,0,color,opacity,weight,effect?.direction<0 ? dash : [6,4],true,r.rev);
  } else {
    if(r.electron && !layers.mode && !layers.cross)arrow(path,0,"#b9aee3",opacity*.38,weight+3.1);
    arrow(path,r.rev ? 2.3 : 0,color,opacity,weight,dash);
    if (r.rev) arrow([...path].reverse(),2.3,color,opacity,weight,dash);
  }
  for (const {id,attach} of satellites) {
    ctx.globalAlpha=opacity*.9;
    const triose=fuel?.key==="low" && ["ALDOB","ALDOA / TPI"].includes(r.code);
    line(center,attach,triose ? color : groups[nodes[id].group].color,picked || triose ? 1.9 : 1.15,[2,3]);
  }
  ctx.globalAlpha=opacity;
  if(effect) {
    const up=effect.direction>0;
    circle(center,5.3,up ? "#5d8f8a" : "#8c6377");
    line({x:center.x-2.5,y:center.y},{x:center.x+2.5,y:center.y},"#fff",1.25);
    if(up)line({x:center.x,y:center.y-2.5},{x:center.x,y:center.y+2.5},"#fff",1.25);
  } else if(picked || satellites.length) circle(center,picked ? 3 : 1.85,color);
  ctx.globalAlpha=1;
}

// The label is the node. Use the same measured rectangle for layout, arrows and the DOM button.
let nodeBoxes = {};
const nameLayouts = new Map();
let namePlan;

function measureName(text, font, maxWidth, anchor) {
  const key = JSON.stringify([text, font, maxWidth, anchor]);
  if (nameLayouts.has(key)) return nameLayouts.get(key);
  ctx.font = `${anchor ? 600 : 500} ${font}px Arial, sans-serif`;
  const measure = value => ctx.measureText(value).width;
  const lines = [];
  const words = text.split(/\s+/);
  let row = "";
  for (const word of words) {
    const next = row ? row + " " + word : word;
    if (row && measure(next) > maxWidth) {
      lines.push(row);
      row = word;
    } else row = next;
  }
  if (row) lines.push(row);
  const leading = Math.ceil(font * 1.12);
  // Reserve the playback weight once. Changing steps never moves a label or an arrow.
  const normalWidth=Math.ceil(Math.max(...lines.map(measure)))+8;
  ctx.font = `700 ${font}px Arial, sans-serif`;
  const activeWidth=Math.ceil(Math.max(...lines.map(measure)))+3;
  const layout = {
    text: lines.join("\n"), w: Math.max(normalWidth,activeWidth),
    h: leading * lines.length + 3, font, leading
  };
  if (nameLayouts.size > 5000) nameLayouts.clear();
  nameLayouts.set(key, layout);
  return layout;
}

function nameBox(p, w, h) {
  return {left:p.x-w/2,right:p.x+w/2,top:p.y-h/2,bottom:p.y+h/2};
}

function boxesTouch(a, b, margin = 0) {
  return a.left < b.right + margin && a.right > b.left - margin &&
    a.top < b.bottom + margin && a.bottom > b.top - margin;
}

// A single plan per scene prevents crowded labels from migrating across
// membranes when the viewport, zoom, selection or filter state changes.
const planScale=25;
function planMetabolites(frame) {
  const fixed={...frame,x:0,y:0,scale:planScale,scaleX:planScale*frame.scaleX/frame.scale};
  const font=({liver:12.5,plantLeaf:13,c4Leaf:12,plantSeed:12.5,muscle:13,camLeaf:13})[activeSceneId] || 12;
  const neighbors=new Map();
  for(const {from,to} of reactions) {
    if(!neighbors.has(from))neighbors.set(from,new Set());
    if(!neighbors.has(to))neighbors.set(to,new Set());
    neighbors.get(from).add(to);
    neighbors.get(to).add(from);
  }
  const occupied=[];
  // Reserve the tightest spaces first. Shorter lines or a slightly smaller
  // type size cost less than pushing a name away from its compartment.
  const items=Object.entries(nodes).map(([id,n])=>{
    const p=project(n.position,fixed,initial);
    const locked=/intermembrane|membrane|lumen|capillary|air space/i.test(n.location);
    return {id,n,p,locked,anchor:!!n.anchor};
  }).sort((a,b)=>Number(b.locked)-Number(a.locked)||Number(b.anchor)-Number(a.anchor)||a.p.y-b.p.y);
  for (const item of items) {
    const {id,n,p,anchor,locked}=item;
    const text=n.label || n.name;
    const free=box=>!occupied.some(other=>boxesTouch(box,other,neighbors.get(id)?.has(other.id)?7:3));
    const sizes=[];
    for(const f of [font,font-1,font-2]) {
      for(const wrap of n.labelWidth ? [n.labelWidth] : [112,74]) {
        const size=measureName(text,f,wrap,anchor);
        if(sizes.some(s=>s.font===f && s.text===size.text))continue;
        sizes.push({...size,cost:(font-f)*4+(size.text.includes("\n") ? 1.6 : 0)});
      }
    }
    let best=Infinity;
    for(const size of sizes){
      if(size.cost>=best) continue;
      for(let d=0;d+size.cost<best && d<=52;d+=2) {
        const count=d ? 16 : 1;
        for(let i=0;i<count;i++){
          const angle=i*Math.PI*2/count;
          const place={x:p.x+Math.cos(angle)*d,y:p.y+Math.sin(angle)*d};
          const box=nameBox(place,size.w,size.h);
          if(!free(box))continue;
          best=d+size.cost;item.place=place;item.size=size;
          break;
        }
      }
    }
    if(!item.place){
      item.size=sizes.at(-1);
      item.place={...p};
      while(!free(nameBox(item.place,item.size.w,item.size.h)))item.place.y+=4;
    }
    occupied.push({...nameBox(item.place,item.size.w,item.size.h),id});
  }
  return items;
}

function layoutMetabolites() {
  const frame=mapFrame();
  if(namePlan?.key!==activeSceneId)namePlan={key:activeSceneId,items:planMetabolites(frame)};
  const z=camera.zoom*frame.scale/planScale;
  nodeBoxes={};
  const occupied=[];
  const relevant=activePathway || activeGroup || layers.cross || activeHormone
    ? new Set(reactions.filter(r=>matchesPathway(r) && (!activeGroup || reactionGroups(r).has(activeGroup)) &&
      (!layers.cross || isCross(r)) && (!activeHormone || regulationFor(r)))
      .flatMap(r=>[r.from,r.to,r.input,r.output,...(r.links||[])])) : null;
  for(const {id,n,anchor,size,place} of namePlan.items) {
    const center={
      x:frame.x+camera.panX+place.x*z,
      y:frame.y+camera.panY+place.y*z
    };
    const box=nameBox(center,size.w*z,size.h*z);
    occupied.push(box);
    nodeBoxes[id]=box;
    points[id]=center;
    const button = nodeLabels[id];
    if(anchor)button.dataset.anchor="";
    const selected = selection?.type === "node" && selection.id === id;
    const featured=guidedHighlight?.nodeIds.has(id);
    const muted = (guidedHighlight ? !featured : relevant && !relevant.has(id) &&
      !(activeGroup===n.group && !layers.cross && !activeHormone)) && !selected;
    button.classList.toggle("tour-featured",Boolean(featured));
    button.hidden = box.right < 0 || box.left > width || box.bottom < 0 || box.top > height;
    button.style.left = center.x+"px";
    button.style.top = center.y+"px";
    button.style.setProperty("--map-zoom",z);
    button.style.width = size.w+"px";
    button.style.height = size.h+"px";
    button.style.fontSize = size.font+"px";
    button.style.lineHeight = size.leading+"px";
    const active=Boolean(fuel && (fuel.bright.has(id) || fuel.regulator?.src===id || (id==="citC" && fuel.key==="high")));
    button.classList.toggle("fate-active",active);
    button.classList.toggle("fate-citrate",active && !fuel.topic && id==="citC");
    if(!fuel)button.classList.remove("fate-current");
    button.style.opacity = fuel && !selected ? (active?1:fuel.ids.has(id) ? .78 : .19) : muted ? .32 : 1;
    if (button.textContent !== size.text) button.textContent = size.text;
  }
  return occupied;
}

function clipPathStart(path, box, gap) {
  const inside = p => p.x >= box.left-gap && p.x <= box.right+gap &&
    p.y >= box.top-gap && p.y <= box.bottom+gap;
  const exit = path.findIndex(p => !inside(p));
  if (exit === 0) return path;
  if (exit < 0) return [];
  const a = path[exit-1], b = path[exit];
  const dx = b.x-a.x, dy = b.y-a.y;
  const tx = dx ? ((dx>0 ? box.right+gap : box.left-gap)-a.x)/dx : Infinity;
  const ty = dy ? ((dy>0 ? box.bottom+gap : box.top-gap)-a.y)/dy : Infinity;
  const t = Math.min(tx,ty);
  return [{x:a.x+dx*t,y:a.y+dy*t},...path.slice(exit)];
}

function pathMidpoint(path) {
  const lengths=path.slice(1).map((p,i)=>Math.hypot(p.x-path[i].x,p.y-path[i].y));
  let distance=lengths.reduce((sum,length)=>sum+length,0)/2;
  for(const [i,length] of lengths.entries()) {
    if(length && distance<=length) {
      const a=path[i],b=path[i+1],t=distance/length;
      return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
    }
    distance-=length;
  }
  return path[0];
}

function reactionGeometry(r) {
  const raw=reactionPath(r),gap=1.4*camera.zoom*mapFrame().scale/planScale;
  // The curved path retains its data-defined membrane crossing or bend.
  let path=clipPathStart(raw,nodeBoxes[r.from],gap);
  path=clipPathStart(path.reverse(),nodeBoxes[r.to],gap).reverse();
  if(path.length<2) {
    // With close parallel reactions a curved end can turn back into its own label.
    path=clipPathStart([points[r.from],points[r.to]],nodeBoxes[r.from],gap/2);
    path=clipPathStart(path.reverse(),nodeBoxes[r.to],gap/2).reverse();
  }
  const center=pathMidpoint(path) || raw[0];
  const satellites=[r.input,r.output,...(r.aux||[])].filter(Boolean).flatMap(id=>{
    const attach=clipPathStart([points[id],center],nodeBoxes[id],gap)[0];
    return attach ? [{id,attach}] : [];
  });
  return {path,center,satellites};
}

function layoutLabels(candidates,occupied) {
  candidates.sort((a,b)=>b.priority-a.priority);
  for(const {button,p,opacity} of candidates) {
    button.hidden=opacity<=.065 || p.x<12 || p.x>width-12 || p.y<20 || p.y>height-20;
  }
  const sizes=candidates.filter(c=>!c.button.hidden).map(c=>
    ({...c,w:c.button.offsetWidth+4,h:c.button.offsetHeight+2}));
  const top=controlsBottom()+4;
  const models=proteinHits.filter(hit=>hit.surface).map(hit=>proteinBounds(hit));
  for(const {button,p,opacity,offset,w,h,leader,side,after,minLift=0} of sizes) {
    let x=leader ? clamp(p.x,w/2+5,width-w/2-5) : p.x+(side||0)*(w/2+7);
    // Let the gap shrink continuously without flipping sides at a zoom threshold.
    if(after)x=Math.min(p.x,Math.max(x,nodeBoxes[after].right+w/2+2));
    const lift=offset*clamp(mapFrame().scale*camera.zoom/22,.75,3.5);
    let y=p.y+Math.sign(lift)*Math.max(minLift,Math.abs(lift));
    let box=nameBox({x,y},w,h);
    const model=models.find(m=>boxesTouch(box,m,2));
    if(model && button.dataset.type==="reaction"){
      y=model.top-h/2-4;
      box=nameBox({x,y},w,h);
    }
    if(box.left<3 || box.right>width-3 || box.top<top || box.bottom>height-28 ||
      models.some(m=>boxesTouch(box,m,2)) || occupied.some(other=>boxesTouch(box,other,1))) {
      button.hidden=true;
      continue;
    }
    occupied.push(box);
    if(leader) {
      ctx.save();ctx.globalAlpha=opacity*.65;
      const [end]=clipPathStart([{x,y},leader.start],box,0);
      if(end)line(leader.start,end,leader.color,1);
      ctx.restore();
    }
    button.style.left=x+"px";
    button.style.top=y+"px";
    button.style.opacity=opacity;
  }
}
function render() {
  scheduled=false;
  let moving=false;
  for (const key of Object.keys(camera)) {
    const delta=target[key]-camera[key];
    moving ||= Math.abs(delta)>.001;
    camera[key]+=reduceMotion || Math.abs(delta)<.001 ? delta : delta*.23;
  }
  if (typeof activeSceneId!=="undefined" && activeSceneId==="overview") return;
  if (!width || !height) return;
  const hormoneTop=controlsBottom()+(height<500 ? 4 : 10);
  hormonePanel.style.top=hormoneTop+"px";
  const guidePanel=document.querySelector("#guidePanel");
  guidePanel.style.top=hormoneTop+"px";guidePanel.style.maxHeight=Math.max(44,height-hormoneTop-60)+"px";
  document.querySelector("#layerKey").style.bottom="64px";
  hormonePanel.style.maxHeight=Math.max(44,height-hormoneTop-60)+"px";
  ctx.clearRect(0,0,width,height);
  points={};
  const occupied=layoutMetabolites();
  drawOrganelle();
  edges=reactions.map(reactionGeometry);
  reactions.forEach(drawEdge);
  drawOverlays();
  if(fuel?.topic)drawFateTraces();
  const candidates=[];
  const density=mapFrame().scale*camera.zoom;
  const enzymeOpacity=clamp((density-26)/9,0,1);
  reactions.forEach((r,i)=>{
    const picked=selection?.type==="reaction" && selection.id===i;
    const muted=((activeGroup && !reactionGroups(r).has(activeGroup)) || (activePathway && !matchesPathway(r)) || (layers.cross && !isCross(r))) && !picked;
    const effect=regulationFor(r);
    const featured=fuel?fuel.active.has(r.code):guidedHighlight?.codes.has(r.code);
    const labelOpacity=(fuel || guidedHighlight) && !featured && !picked ? 0 : 1;
    if(fuel && i===fuel.gate){edgeLabels[i].hidden=true;return;}
    edgeLabels[i].classList.toggle("tour-featured",Boolean(featured && !fuel));
    edgeLabels[i].classList.toggle("fate-active",Boolean(featured && fuel));
    // Put names beside steep straight arrows. Their slope is independent of zoom.
    const a=points[r.from],b=points[r.to];
    const vertical=!r.site && !r.bend && Math.abs(b.x-a.x)<.5*Math.abs(b.y-a.y);
    const side=r.labelSide ?? (vertical ? 1 : 0);
    candidates.push({button:edgeLabels[i],p:edges[i].center,
      opacity:(picked || effect || featured ? 1 : enzymeOpacity)*(muted ? .3 : labelOpacity),
      offset:-(r.labelLift ?? (side ? 0 : 11)),side,after:r.labelAfter,minLift:r.labelLift && !side ? 21 : 0,
      priority:picked ? 4 : effect || featured ? 3.5 : 1});
  });
  addControlCandidates(candidates);
  for(const [id,part] of Object.entries(anatomy)) {
    const opacity=density<10 ? 0 : .92;
    const p=project(part.position),a=project(part.anchor);
    const leader=id!=="matrix" && id!=="cytosol" ? {start:a,color:part.color} : null;
    candidates.push({button:anatomyLabels[id],p,leader,opacity,offset:0,priority:selection?.type==="compartment" && selection.id===id ? 5 : 1});
  }
  layoutLabels(candidates,occupied);
  metric.textContent=camera.zoom.toFixed(2)+"×";
  metric.dataset.fit=String(camera.zoom<=1.01);
  positionPopup();
  if(fuel){moveFuelPulse();positionFuelGate();}
  if (moving && !reduceMotion) draw();
}
function draw() {
  if (scheduled) return;
  scheduled=true;
  requestAnimationFrame(render);
}

function visibleMapArea() {
  const viewport=window.visualViewport;
  const rect=canvas.getBoundingClientRect();
  const viewportLeft=(viewport?.offsetLeft||0)-rect.left;
  const viewportTop=(viewport?.offsetTop||0)-rect.top;
  const left=Math.max(0,viewportLeft),top=Math.max(0,viewportTop);
  const right=Math.min(width,viewportLeft+(viewport?.width||width));
  const bottom=Math.min(height,viewportTop+(viewport?.height||height));
  return {left,top,right,bottom,width:right-left,height:bottom-top};
}
function positionPopup() {
  if (!selection || !width || !height) {
    popup.hidden=true;
    connector.hidden=true;
    return;
  }
  const area=visibleMapArea();
  const anchor=selectionPoint();
  if (!anchor || anchor.x<area.left+8 || anchor.x>area.right-8 || anchor.y<area.top+8 || anchor.y>area.bottom-8) {
    popup.hidden=true;
    connector.hidden=true;
    return;
  }
  popup.hidden=false;
  const margin=12;
  const box=proteinPopupBounds(anchor,selection.protein);
  const tourPanel=fuel?fuelPanel:document.querySelector("#tourPanel");
  if(!tourPanel.hidden && width>=860 && anchor.x<width-tourPanel.offsetWidth-32){
    area.right=Math.min(area.right,width-tourPanel.offsetWidth-26);
    area.width=area.right-area.left;
  }
  const viewportScale=Math.min(1,area.width/360,area.height/650);
  const mapScale=clamp(camera.zoom/detailsReferenceZoom,.65,1.20);
  const preferredScale=clamp(viewportScale*mapScale*detailsUserScale,.30,1.25);
  const scale=Math.min(preferredScale,(area.width-margin*2)/popup.offsetWidth);
  popup.style.transform=`scale(${scale})`;
  document.querySelector("#detailsReset").textContent=Math.round(scale*100)+"%";
  const topLimit=area.top+margin,bottomLimit=area.bottom-margin;
  const sheet=area.width<680 && area.height>=540;
  const space=sheet ? Math.min(area.height*.57,area.height-controlsBottom()-56) : bottomLimit-topLimit;
  popup.style.maxHeight=Math.min(520,space/scale)+"px";
  const cardWidth=popup.offsetWidth*scale,cardHeight=popup.offsetHeight*scale;
  const above=box.top-topLimit,below=bottomLimit-box.bottom;
  let left=anchor.x-cardWidth/2,top;
  if(sheet){
    left=area.left+(area.width-cardWidth)/2;
    const overlaps=(selection.protein ? box.bottom : anchor.y)>bottomLimit-cardHeight;
    top=overlaps && cardHeight<above ? box.top-cardHeight : bottomLimit-cardHeight;
  }
  else if(cardHeight<=above)top=box.top-cardHeight;
  else if(cardHeight<=below)top=box.bottom;
  else {
    top=anchor.y-cardHeight/2;
    if(box.right+cardWidth<=area.right-margin)left=box.right;
    else if(box.left-cardWidth>=area.left+margin)left=box.left-cardWidth;
    else if(selection.protein)left=area.right-box.right>box.left-area.left ? box.right : box.left-cardWidth;
  }
  left=clamp(left,area.left+margin,area.right-cardWidth-margin);
  top=clamp(top,topLimit,bottomLimit-cardHeight);
  popup.style.left=left+"px";
  popup.style.top=top+"px";
  const endX=clamp(anchor.x,left+8,left+cardWidth-8);
  const endY=clamp(anchor.y,top+8,top+cardHeight-8);
  popupLeader.setAttribute("d",`M${anchor.x} ${anchor.y} L${endX} ${endY}`);
  connector.style.setProperty("--focus",(selection.type==="compartment" ? anatomy[selection.id] : groups[selection.type==="node" ? nodes[selection.id].group : reactions[selection.id].group]).color);
  connector.hidden=false;
}
function resizeDetails(factor) {
  detailsUserScale=clamp(detailsUserScale*factor,.45,1.60);
  draw();
}
document.querySelector("#detailsSmaller").addEventListener("click",()=>resizeDetails(1/1.18));
document.querySelector("#detailsLarger").addEventListener("click",()=>resizeDetails(1.18));
document.querySelector("#detailsReset").addEventListener("click",()=>{
  detailsUserScale=1;
  detailsReferenceZoom=camera.zoom;
  draw();
});
for(const event of ["resize","scroll"])window.visualViewport?.addEventListener(event,()=>{if(selection)draw();});

function effectReadout(effect) {
  return effect.readout || (effect.timescale==="hours" ? "enzyme expression" : "enzyme activity");
}
function regulationDetail(hormone,effect) {
  const up=effect.direction>0;
  const sources=effect.sources.map(key=>{
    const source=regulationSources[key];
    if (!source) return "";
    const label=source.url ? `<a class="source" href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label}</a>` : `<span class="source">${source.label}</span>`;
    return `${label}<small class="regulation-evidence">${source.context}</small>`;
  }).join("");
  return `<section class="regulation-note" data-direction="${up ? "up" : "down"}" aria-label="${hormone.name} regulation">
    <div class="kicker">${hormone.name} / ${effect.timescale}</div>
    <strong>${up ? "Enhanced" : "Inhibited"} · ${effectReadout(effect)}</strong>
    <p>${effect.mechanism}</p>${sources}</section>`;
}
function regulationPreview(r) {
  if(activeHormone) {
    const hormone=hormones[activeHormone],effect=regulationFor(r);
    return effect ? regulationDetail(hormone,effect) : `<p class="regulation-unmapped">No ${hormone.name.toLowerCase()} rule is included for this step.</p>`;
  }
  const entries=Object.values(hormones).filter(hormone=>hormone.effects[r.regulationKey || r.code]);
  return entries.length ? `<details class="full-structure"><summary>Regulation by signal or state (${entries.length})</summary>${entries.map(hormone=>regulationDetail(hormone,hormone.effects[r.regulationKey || r.code])).join("")}</details>` : "";
}
function renderInspector() {
  if (!selection) {
    inspector.innerHTML="";
    popupTitle.textContent="";
    popup.hidden=true;
    connector.hidden=true;
    return;
  }
  if (selection.type==="compartment") {
    const part=anatomy[selection.id];
    popupTitle.textContent=part.name;
    inspector.innerHTML=`<div class="kicker">Cellular compartment</div><p>${part.text}</p>`;
  } else if (selection.type==="reaction") {
    const r=reactions[selection.id];
    popupTitle.textContent=r.name;
    inspector.innerHTML=`${selection.protein ? proteinReferences(r,selection.protein) : ""}
      <div class="kicker">${r.pathway || groups[r.group].name} / ${r.multi ? "Multiple steps" : r.transport ? "Transport" : r.rev ? "Reversible reaction" : "Forward reaction"}</div>
      <div class="equation"><small class="kicker">${r.transport ? "Exchange" : "Reaction equation"}</small>${r.eq}</div>
      ${reactionBadges(r)}
      ${fuelReactionNote(r)}
      ${reactionPreview(r)}
      <dl class="facts"><dt>${r.machinery ? "Shuttle proteins" : r.transport ? "Transporter" : r.multi ? "Key enzyme(s)" : "Enzyme"}</dt><dd>${r.machinery || r.code}</dd><dt>Compartment</dt><dd>${r.where}</dd>${r.cofactor ? `<dt>Cofactors</dt><dd>${r.cofactor}</dd>` : ""}${r.catalytic ? `<dt>Catalytic residue</dt><dd>${r.catalytic}</dd>` : ""}</dl>
      ${r.note ? `<p>${r.note}</p>` : ""}
      ${stepsPreview(r)}
      ${controlSection(r)}
      ${regulationPreview(r)}
      ${selection.protein ? "" : proteinReferences(r)}
      ${r.textbook ? `<p class="textbook-source">Lehninger Principles of Biochemistry, 6th ed. · ${r.textbook}</p>` : ""}
      ${referenceLink(r)}`;
  } else {
    const n=nodes[selection.id];
    const id=nodeMolecule(selection.id);
    const suffix=n.label?.match(/ \((?:cytosol|matrix|ER|IMS|blood|stroma|lumen|peroxisome|glyoxysome|IMM)(?: pool)?\)$/i)?.[0] || "";
    popupTitle.textContent=metaboliteTitle(n,suffix);
    inspector.innerHTML=`<div class="kicker">Metabolite / ${groups[n.group].name}</div>
      <dl class="facts"><dt>Compartment</dt><dd>${n.location}</dd></dl>
      ${fateNodeLink(selection.id)}
      ${nodeStructure(selection.id,id)}
      ${nodeInfo(selection.id)}
      <details class="full-structure"><summary>Connected reactions</summary><div class="links" id="connected"></div></details>`;
    const connected=inspector.querySelector("#connected");
    reactions.forEach((r,i)=>{
      if (![r.from,r.to,r.input,r.output,...(r.links||[])].includes(selection.id)) return;
      const button=document.createElement("button");
      const effect=regulationFor(r);
      button.textContent=(effect ? (effect.direction>0 ? "↑ " : "↓ ") : "")+r.name;
      button.addEventListener("click",()=>focusRegulatedReaction(i));
      connected.append(button);
    });
    if(!connected.children.length) connected.closest("details")?.remove();
  }
  inspector.scrollTop=0;
}
function select(type,id,protein=null) {
  selection={type,id,protein};
  if(fuel)runFuelClock();
  detailsReferenceZoom=camera.zoom;
  for (const button of labels.children) {
    button.setAttribute("aria-pressed",String(button.dataset.type===type && button.dataset.id===String(id)));
  }
  renderInspector();
  draw();
}
function closePopup() {
  const resumeFuel=Boolean(fuel && selection);
  const restoreStep=Boolean(selection && guidedHighlight && guidedTour?.returnToStep);
  if(guidedTour)guidedTour.returnToStep=false;
  selection=null;
  for (const button of labels.children) button.setAttribute("aria-pressed","false");
  renderInspector();
  if(restoreStep)fitGuidedStep();
  if(resumeFuel){fitFuel();runFuelClock();}
  draw();
}
document.querySelector("#closePopup").addEventListener("click",()=>{
  const focusTarget=selection?.type==="compartment" ? anatomyLabels[selection.id] : selection?.type==="node" ? nodeLabels[selection.id] : edgeLabels[selection?.id];
  closePopup();
  if (focusTarget && !focusTarget.hidden) focusTarget.focus({preventScroll:true});
});
document.addEventListener("keydown",event=>{
  if (event.key==="Escape") { if(selection)closePopup(); else if(overviewState.organ)showOverviewOrgan(null); else if(legend.classList.contains("expanded"))showFilters(false); else if(mapPanels.some(panel=>panel.open))mapPanels.forEach(panel=>panel.open=false); else if(fuel)closeFuel(); else dismissGuidedTour({focus:true}); }
});
new ResizeObserver(()=>{ if (selection) draw(); }).observe(popup);

function metaboliteTitle(n,suffix="") {
  if(suffix)return n.name.endsWith(suffix) ? n.name : n.name+suffix;
  if(!Object.values(nodes).some(other=>other!==n && other.name===n.name)) return n.name;
  const location=n.location.replace(/ [(].*$/, "").replace(/^[A-Z](?=[a-z])/,c=>c.toLowerCase());
  const context=activeSceneId==="camLeaf" ? n.label?.match(/ [(]([^)]*)[)]$/)?.[1] : null;
  return n.name+" ("+(context || location)+")";
}
function makeLabel(type,id,text,name,group) {
  const button=document.createElement("button");
  button.className=type==="reaction" ? "tag edge" : type==="node" ? "tag metabolite" : "tag";
  button.hidden=true;
  button.textContent=text;
  button.style.setProperty("--color",groups[group].color);
  button.dataset.type=type;
  button.dataset.id=id;
  button.setAttribute("aria-label",name);
  if(type==="node"){
    button.title=name+" · "+nodes[id].location;
    button.setAttribute("aria-label",button.title);
  }
  button.setAttribute("aria-pressed","false");
  button.addEventListener("click",()=>{
    if(width<680 && camera.zoom*mapFrame().scale<17 && type==="node")focusNode(id);
    else select(type,id);
  });
  labels.append(button);
  return button;
}
const nodeLabels=Object.fromEntries(Object.entries(nodes).map(([id,n])=>[id,makeLabel("node",id,n.label||n.name,n.name,n.group)]));
const edgeLabels=reactions.map((r,i)=>makeLabel("reaction",i,r.multi ? r.code+" ⋯" : r.code,r.name,r.group));
// The fitted text and clipped path can differ from the raw molecular positions.
function focusMapPoint(point,type,id,protein=null){
  if(!point)return;
  const f=mapFrame();
  const z=Math.min(zoomLimits().max,Math.max(target.zoom,1.8,31/f.scale));
  const tourWidth=fuel && !fuelStacked()?fuelPanel.offsetWidth+32:guidedTour && width>=860 ? document.querySelector("#tourPanel").offsetWidth+38 : 0;
  const x=(width-tourWidth)/2;
  const y=width<680 ? controlsBottom()+Math.max(55,(height-controlsBottom())*.2) : f.y;
  target.panX=x-f.x-(point.x-f.x-camera.panX)*z/camera.zoom;
  target.panY=y-f.y-(point.y-f.y-camera.panY)*z/camera.zoom;
  target.zoom=z;
  if(guidedHighlight && guidedTour)guidedTour.returnToStep=true;
  if(width<900)for(const panel of mapPanels)panel.open=false;
  select(type,id,protein);
  detailsReferenceZoom=z;
}
function focusRegulatedReaction(index) {
  focusMapPoint(edges[index]?.center,"reaction",index);
}
function setHormone(id) {
  if(guidedTour && id) dismissGuidedTour();
  activeHormone=hormones[id] ? id : null;
  const hormone=hormones[activeHormone];
  document.querySelector("#hormoneActive").textContent=hormone?.name || "Off";
  hormonePanel.dataset.active=String(Boolean(hormone));
  document.querySelector("#clearHormone").disabled=!hormone;
  for(const [key,button] of Object.entries(hormoneButtons))button.setAttribute("aria-pressed",String(key===activeHormone));
  for(const [i,r] of reactions.entries()) {
    const effect=regulationFor(r),button=edgeLabels[i];
    button.dataset.regulation=effect ? (effect.direction>0 ? "up" : "down") : "";
    button.textContent=effect ? `${effect.direction>0 ? "↑" : "↓"} ${r.code} · ${effect.timescale==="state" ? (effect.readout==="relative activity" ? "activity" : "flux") : effect.timescale==="hours" ? "h" : "min"}` : (r.multi ? r.code+" ⋯" : r.code);
    button.setAttribute("aria-label",effect ? `${r.name}: ${effect.direction>0 ? "enhanced" : "inhibited"} by ${hormone.name}, ${effect.timescale}` : r.name);
  }
  if(hormone) {
    const affected=reactions.map((r,i)=>({r,i,effect:regulationFor(r)})).filter(item=>item.effect);
    hormoneFeedback.innerHTML=`<p class="hormone-summary">${hormone.description}</p>${signalInCell(activeHormone)}<details class="hormone-steps"><summary>Affected reactions (${affected.length})</summary><div class="links" id="regulatedSteps"></div></details>`;
    const links=hormoneFeedback.querySelector("#regulatedSteps");
    for(const {r,i,effect} of affected) {
      const button=document.createElement("button");
      button.innerHTML=`${effect.direction>0 ? "↑" : "↓"} ${r.code}<small>${effect.timescale==="state" ? "State" : effect.timescale} · ${effectReadout(effect)}</small>`;
      button.setAttribute("aria-label",`Find ${r.name}, ${effect.direction>0 ? "enhanced" : "inhibited"}, ${effect.timescale}`);
      button.addEventListener("click",()=>focusRegulatedReaction(i));
      links.append(button);
    }
  } else hormoneFeedback.innerHTML=`<p class="hormone-summary">${typeof currentScene==="function" ? currentScene().panelEmptyText : "Choose a hormone to reveal its mapped control points."}</p>`;
  if(typeof updateResetFiltersBtn==="function")updateResetFiltersBtn();
  renderInspector();
  draw();
}
for(const family of [...new Set(Object.values(hormones).map(hormone=>hormone.family))]) {
  const section=document.createElement("section");
  section.className="hormone-group";
  const heading=document.createElement("h3");heading.textContent=family;
  const options=document.createElement("div");options.className="hormone-options";
  options.setAttribute("role","group");options.setAttribute("aria-label",family);
  for(const [id,hormone] of Object.entries(hormones).filter(([,hormone])=>hormone.family===family)) {
    const button=document.createElement("button");
    button.type="button";button.textContent=hormone.name;button.setAttribute("aria-pressed","false");
    button.addEventListener("click",()=>setHormone(activeHormone===id ? null : id));
    options.append(button);hormoneButtons[id]=button;
  }
  section.append(heading,options);hormoneOptions.append(section);
}
document.querySelector("#clearHormone").addEventListener("click",()=>setHormone(null));
const anatomyLabels=Object.fromEntries(Object.entries(anatomy).map(([id,part])=>{
  const button=makeLabel("compartment",id,part.name,part.name,"core");
  button.classList.add("anatomy-tag");
  button.style.setProperty("--color",part.color);
  return [id,button];
}));
const PROTEIN_SURFACES = {
  "5XTD": {
    "w": 340,
    "h": 276,
    "x": 0.5718,
    "y": 0.7207,
    "mask": [
      14,
      30,
      63,
      127,
      127,
      126,
      14846,
      32764,
      32766,
      32764,
      32764,
      65528,
      32760,
      32760,
      32760,
      3184
    ],
    "file": "assets/proteins/5XTD.js?v=f16f9ab4a580"
  },
  "8GS8": {
    "w": 238,
    "h": 340,
    "x": 0.6687,
    "y": 0.7645,
    "mask": [
      190,
      2047,
      16383,
      16382,
      16382,
      16383,
      16382,
      16380,
      16380,
      32704,
      32704,
      32640,
      65408,
      65280,
      65280,
      15360
    ],
    "file": "assets/proteins/8GS8.js?v=34c382d47c32"
  },
  "5XTE": {
    "w": 295,
    "h": 340,
    "x": 0.497,
    "y": 0.6036,
    "mask": [
      3696,
      8184,
      32766,
      65535,
      65535,
      32766,
      16380,
      32766,
      16380,
      8184,
      8184,
      16380,
      8184,
      8184,
      8184,
      4104
    ],
    "file": "assets/proteins/5XTE.js?v=647b93686d70"
  },
  "5Z62": {
    "w": 326,
    "h": 340,
    "x": 0.5069,
    "y": 0.497,
    "mask": [
      1968,
      8176,
      16368,
      16382,
      16382,
      16383,
      16383,
      16382,
      16382,
      16382,
      32766,
      32766,
      65532,
      32752,
      16320,
      14336
    ],
    "file": "assets/proteins/5Z62.js?v=c106c709b1b9"
  },
  "8H9S": {
    "w": 201,
    "h": 340,
    "x": 0.3837,
    "y": 0.811,
    "mask": [
      384,
      16352,
      32764,
      65534,
      32766,
      65535,
      65535,
      32760,
      16376,
      15614,
      7806,
      4094,
      2046,
      8191,
      4094,
      3312
    ],
    "file": "assets/proteins/8H9S.js?v=37b5ee58b4d4"
  },
  "1OKC": {
    "w": 283,
    "h": 340,
    "x": 0.4808,
    "y": 0.5474,
    "mask": [
      576,
      1008,
      8190,
      16382,
      16382,
      8190,
      8190,
      8188,
      8188,
      8188,
      32764,
      32764,
      32764,
      65532,
      32760,
      24
    ],
    "file": "assets/proteins/1OKC.js?v=9ec05bde3142"
  },
  "2JK4": {
    "w": 340,
    "h": 326,
    "x": 0.5135,
    "y": 0.5371,
    "mask": [
      0,
      28,
      18526,
      31999,
      32764,
      65532,
      32764,
      32764,
      32764,
      16380,
      16380,
      16380,
      16380,
      16352,
      7872,
      128
    ],
    "file": "assets/proteins/2JK4.js?v=cc36050cd747"
  },
  "9MNY": {
    "w": 302,
    "h": 340,
    "x": 0.4261,
    "y": 0.4112,
    "mask": [
      9216,
      32712,
      16383,
      16383,
      2046,
      2044,
      2044,
      4088,
      4088,
      8188,
      8190,
      32766,
      32510,
      61444,
      28672,
      12288
    ],
    "file": "assets/proteins/9MNY.js?v=2537b8d51b37"
  },
  "21OR": {
    "w": 312,
    "h": 340,
    "x": 0.532,
    "y": 0.4979,
    "mask": [
      768,
      4032,
      8160,
      8160,
      16332,
      32734,
      32767,
      65535,
      65534,
      65534,
      32767,
      32760,
      16368,
      8160,
      3968,
      768
    ],
    "file": "assets/proteins/21OR.js?v=fd47cc5810bf"
  },
  "7WSM": {
    "w": 254,
    "h": 340,
    "x": 0.4939,
    "y": 0.5104,
    "mask": [
      3968,
      8128,
      32704,
      16380,
      32766,
      65534,
      65534,
      32767,
      32766,
      32766,
      65532,
      65532,
      32764,
      32760,
      32380,
      14376
    ],
    "file": "assets/proteins/7WSM.js?v=7ad13eae939b"
  },
  "3JCU": {
    "w": 340,
    "h": 152,
    "x": 0.5,
    "y": 0.3289,
    "mask": [
      2016,
      65535,
      65535,
      65535,
      65535,
      65535,
      65535,
      65535,
      32766,
      16380,
      16380,
      16380,
      8184,
      4080,
      3696,
      1056
    ],
    "file": "assets/proteins/3JCU.js?v=22be204687a9"
  },
  "6RQF": {
    "w": 340,
    "h": 300,
    "x": 0.5102,
    "y": 0.3872,
    "mask": [
      1632,
      3696,
      16380,
      16380,
      8188,
      8184,
      8188,
      16380,
      16380,
      16380,
      65534,
      65535,
      65535,
      65535,
      65151,
      8206
    ],
    "file": "assets/proteins/6RQF.js?v=c6804363c1d8"
  },
  "5ZJI": {
    "w": 340,
    "h": 178,
    "x": 0.4373,
    "y": 0.5877,
    "mask": [
      16,
      240,
      496,
      1008,
      1008,
      30719,
      65535,
      65535,
      32766,
      65535,
      65535,
      65535,
      32764,
      2552,
      496,
      128
    ],
    "file": "assets/proteins/5ZJI.js?v=663b5e6a8f2b"
  },
  "6FKF": {
    "w": 206,
    "h": 340,
    "x": 0.475,
    "y": 0.8532,
    "mask": [
      952,
      8190,
      16383,
      32767,
      65534,
      32766,
      65534,
      32766,
      8158,
      4078,
      2044,
      8188,
      8190,
      8188,
      8188,
      8184
    ],
    "file": "assets/proteins/6FKF.js?v=9dd1e9094bdd"
  },
  "7A23": {
    "w": 340,
    "h": 253,
    "x": 0.5576,
    "y": 0.6948,
    "mask": [
      14,
      126,
      127,
      63,
      127,
      1022,
      2046,
      16380,
      16380,
      32764,
      32760,
      65528,
      65528,
      32752,
      32760,
      15472
    ],
    "file": "assets/proteins/7A23.js?v=f31026a46066"
  },
  "7JRP": {
    "w": 308,
    "h": 340,
    "x": 0.4996,
    "y": 0.6441,
    "mask": [
      3824,
      8184,
      32766,
      65535,
      65535,
      65534,
      32766,
      16380,
      16380,
      16380,
      8184,
      16380,
      8184,
      8184,
      8184,
      8184
    ],
    "file": "assets/proteins/7JRP.js?v=57c4eff94f0c"
  },
  "7JRO": {
    "w": 287,
    "h": 340,
    "x": 0.5389,
    "y": 0.4952,
    "mask": [
      3904,
      16352,
      65520,
      32764,
      32766,
      32767,
      32767,
      32767,
      32767,
      32767,
      32767,
      16382,
      8190,
      4080,
      1920,
      1536
    ],
    "file": "assets/proteins/7JRO.js?v=61830f245690"
  },
  "P53007": {
    "w": 278,
    "h": 340,
    "x": 0.4708,
    "y": 0.449,
    "mask": [
      1600,
      8184,
      8190,
      8190,
      8190,
      8190,
      8184,
      4088,
      8188,
      32764,
      32766,
      32764,
      65535,
      30718,
      816,
      768
    ],
    "file": "assets/proteins/P53007.js?v=a95637facd2e"
  },
  "O43772": {
    "w": 245,
    "h": 340,
    "x": 0.4893,
    "y": 0.433,
    "mask": [
      448,
      2040,
      8188,
      16380,
      16382,
      16376,
      8176,
      8184,
      8188,
      16380,
      65535,
      32766,
      16380,
      8048,
      3840,
      3072
    ],
    "file": "assets/proteins/O43772.js?v=678a52df3797"
  },
  "1V4S": {
    "w": 287,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      960,
      1020,
      16382,
      16382,
      16382,
      32766,
      65534,
      32766,
      16372,
      16376,
      16376,
      8188,
      2044,
      1022,
      1016,
      496
    ],
    "file": "assets/proteins/1V4S.js?v=3aa11644243b"
  },
  "8W2H": {
    "w": 280,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      3696,
      4080,
      16380,
      16380,
      65535,
      65535,
      32766,
      8184,
      8184,
      32766,
      65535,
      65535,
      16380,
      16380,
      4080,
      3696
    ],
    "file": "assets/proteins/8W2H.js?v=1efac679c2f1"
  },
  "4OMT": {
    "w": 288,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      768,
      7936,
      8128,
      8160,
      8188,
      8190,
      16383,
      16382,
      65534,
      65534,
      32764,
      32752,
      8184,
      4088,
      4080,
      464
    ],
    "file": "assets/proteins/4OMT.js?v=97285d647667"
  },
  "4WNC": {
    "w": 187,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      2016,
      8176,
      16380,
      32766,
      65535,
      65535,
      32766,
      16368,
      4088,
      32766,
      32766,
      65534,
      32766,
      32764,
      16376,
      2032
    ],
    "file": "assets/proteins/4WNC.js?v=6f6f331a5a37"
  },
  "1Z8D": {
    "w": 290,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      12288,
      14360,
      16376,
      16376,
      16380,
      32766,
      65535,
      65534,
      32764,
      24568,
      8188,
      8188,
      4092,
      2040,
      960,
      768
    ],
    "file": "assets/proteins/1Z8D.js?v=d229af1c3bff"
  },
  "1NI4": {
    "w": 287,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      60,
      508,
      2046,
      4094,
      32766,
      65534,
      65534,
      65534,
      65534,
      65534,
      65534,
      32767,
      16383,
      1022,
      1022,
      126
    ],
    "file": "assets/proteins/1NI4.js?v=d1d28f2aa9e2"
  },
  "8ZVW": {
    "w": 320,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      256,
      992,
      2032,
      4088,
      4088,
      4092,
      4094,
      8190,
      16382,
      65535,
      65535,
      32766,
      8188,
      8184,
      2032,
      96
    ],
    "file": "assets/proteins/8ZVW.js?v=8122518a4fdc"
  },
  "7CE3": {
    "w": 235,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      15416,
      32766,
      32767,
      65535,
      32767,
      32767,
      16382,
      16366,
      16364,
      16382,
      32766,
      32766,
      32766,
      32766,
      16382,
      124
    ],
    "file": "assets/proteins/7CE3.js?v=a54259399aa3"
  },
  "5DOT": {
    "w": 154,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      504,
      8188,
      16380,
      32764,
      65532,
      16380,
      32760,
      32760,
      8190,
      16382,
      16380,
      16383,
      16382,
      16380,
      16376,
      8064
    ],
    "file": "assets/proteins/5DOT.js?v=17ee2b9c668d"
  },
  "1OTH": {
    "w": 315,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      1568,
      16352,
      32752,
      65532,
      32766,
      16382,
      16383,
      8190,
      32764,
      32764,
      32760,
      32760,
      32760,
      16352,
      480,
      64
    ],
    "file": "assets/proteins/1OTH.js?v=82b8836c8d7a"
  },
  "8RUC": {
    "w": 337,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      1536,
      3968,
      8064,
      8188,
      8190,
      8191,
      8191,
      32766,
      32766,
      65528,
      65528,
      32760,
      16376,
      504,
      496,
      96
    ],
    "file": "assets/proteins/8RUC.js?v=5b3b43701d03"
  },
  "1JQO": {
    "w": 240,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      2040,
      8184,
      16383,
      16383,
      16383,
      16383,
      16382,
      16382,
      32764,
      32764,
      65532,
      65532,
      65532,
      65532,
      16376,
      8160
    ],
    "file": "assets/proteins/1JQO.js?v=aac4086088d1"
  },
  "6G2D": {
    "w": 235,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      192,
      2040,
      2040,
      2044,
      4088,
      4095,
      16383,
      65535,
      65535,
      16383,
      4094,
      4088,
      2044,
      2040,
      2040,
      192
    ],
    "file": "assets/proteins/6G2D.js?v=b1d5e76f639e"
  },
  "6QFB": {
    "w": 187,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      254,
      7679,
      16382,
      16368,
      65528,
      63996,
      29688,
      4032,
      8160,
      8160,
      960,
      1016,
      1016,
      1016,
      4092,
      2040
    ],
    "file": "assets/proteins/6QFB.js?v=79cb698c16a3"
  },
  "2VZ8": {
    "w": 291,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      112,
      7928,
      16252,
      16248,
      16120,
      65528,
      65528,
      32760,
      32760,
      32764,
      32703,
      32575,
      16287,
      8094,
      3980,
      1792
    ],
    "file": "assets/proteins/2VZ8.js?v=7aba0edf1796"
  },
  "1ACO": {
    "w": 278,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      16256,
      16320,
      32760,
      65532,
      32764,
      32766,
      16382,
      65534,
      65535,
      32767,
      32766,
      32764,
      16352,
      32704,
      30720,
      12288
    ],
    "file": "assets/proteins/1ACO.js?v=dbbed912dc5f"
  },
  "1AOS": {
    "w": 340,
    "h": 314,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      28702,
      65151,
      65535,
      65535,
      32766,
      16380,
      8184,
      8184,
      8184,
      8184,
      8184,
      4080,
      2016,
      2016,
      2016,
      384
    ],
    "file": "assets/proteins/1AOS.js?v=b5f626db6057"
  },
  "1CIV": {
    "w": 284,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      3072,
      32752,
      32736,
      32752,
      32760,
      32760,
      16376,
      16382,
      16383,
      32766,
      32766,
      65532,
      32736,
      32736,
      16320,
      512
    ],
    "file": "assets/proteins/1CIV.js?v=0b48ff8af27a"
  },
  "1D3G": {
    "w": 317,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      192,
      1008,
      2044,
      16380,
      16382,
      8188,
      16382,
      32767,
      65534,
      32766,
      32764,
      32764,
      6140,
      1020,
      1008,
      64
    ],
    "file": "assets/proteins/1D3G.js?v=5f060bf613fb"
  },
  "1FNB": {
    "w": 311,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      192,
      992,
      2040,
      8188,
      16380,
      16380,
      32764,
      65528,
      32760,
      16376,
      16382,
      16383,
      16382,
      4082,
      2016,
      192
    ],
    "file": "assets/proteins/1FNB.js?v=ff17bb56f928"
  },
  "1HWK": {
    "w": 246,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      12316,
      32764,
      32760,
      32764,
      32766,
      65534,
      65535,
      65534,
      65535,
      32766,
      32766,
      16380,
      16380,
      32766,
      65532,
      30720
    ],
    "file": "assets/proteins/1HWK.js?v=52b4164779bf"
  },
  "1I0E": {
    "w": 135,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      32704,
      16256,
      3584,
      0,
      4080,
      4080,
      960,
      0,
      222,
      511,
      124,
      0,
      0,
      28416,
      65408,
      15872
    ],
    "file": "assets/proteins/1I0E.js?v=d740e0bcde85"
  },
  "1QO5": {
    "w": 199,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      56,
      504,
      1016,
      496,
      1536,
      16128,
      16320,
      8064,
      7168,
      254,
      255,
      255,
      14590,
      14364,
      63488,
      61440
    ],
    "file": "assets/proteins/1QO5.js?v=c1f7e350bb45"
  },
  "1VBG": {
    "w": 220,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      448,
      4088,
      16382,
      16382,
      4094,
      2044,
      15352,
      16376,
      32764,
      65534,
      32767,
      8190,
      4094,
      4088,
      2040,
      384
    ],
    "file": "assets/proteins/1VBG.js?v=5bdf96a199ba"
  },
  "1WYI": {
    "w": 223,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      440,
      8184,
      16382,
      65534,
      32766,
      32766,
      8190,
      8190,
      8190,
      8190,
      32766,
      65534,
      65534,
      16382,
      8184,
      448
    ],
    "file": "assets/proteins/1WYI.js?v=ac7fc644f200"
  },
  "1YP2": {
    "w": 286,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      14348,
      16380,
      32766,
      32766,
      65535,
      32767,
      32766,
      65535,
      32767,
      32767,
      32766,
      32767,
      32766,
      32766,
      16380,
      14076
    ],
    "file": "assets/proteins/1YP2.js?v=cc77d9b15ea6"
  },
  "2AEB": {
    "w": 220,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      8128,
      16352,
      16352,
      32752,
      16352,
      16320,
      8064,
      1536,
      0,
      3840,
      4032,
      32767,
      32767,
      65532,
      32736,
      8064
    ],
    "file": "assets/proteins/2AEB.js?v=e805470aa5e9"
  },
  "2DFD": {
    "w": 314,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      96,
      3324,
      32764,
      32766,
      65534,
      65534,
      65534,
      32764,
      16382,
      16382,
      32767,
      32767,
      32766,
      16382,
      7984,
      1536
    ],
    "file": "assets/proteins/2DFD.js?v=4944dedf05a1"
  },
  "2H06": {
    "w": 304,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      16,
      4092,
      4094,
      16383,
      32767,
      65532,
      65532,
      16376,
      16376,
      65532,
      65532,
      32766,
      16383,
      4094,
      2044,
      16
    ],
    "file": "assets/proteins/2H06.js?v=5dc7c5cc4c42"
  },
  "2NZ2": {
    "w": 241,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      992,
      4080,
      8184,
      8184,
      8184,
      8176,
      16368,
      32752,
      65520,
      65504,
      16352,
      4076,
      3966,
      2047,
      2046,
      192
    ],
    "file": "assets/proteins/2NZ2.js?v=858695585a6d"
  },
  "2NZT": {
    "w": 238,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      2016,
      4088,
      4088,
      8188,
      65532,
      65532,
      32764,
      16380,
      16382,
      16383,
      16383,
      16382,
      16376,
      8188,
      8184,
      2032
    ],
    "file": "assets/proteins/2NZT.js?v=cecae9276d59"
  },
  "2XE7": {
    "w": 245,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      192,
      4088,
      8188,
      16382,
      32764,
      32760,
      65504,
      32760,
      16380,
      32766,
      32767,
      32764,
      16376,
      32736,
      4080,
      608
    ],
    "file": "assets/proteins/2XE7.js?v=20e88b39f81a"
  },
  "4JNK": {
    "w": 324,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      1088,
      8176,
      16376,
      32764,
      65534,
      65535,
      32766,
      16380,
      16380,
      32766,
      32766,
      32766,
      16380,
      16376,
      8176,
      3104
    ],
    "file": "assets/proteins/4JNK.js?v=6d987e232668"
  },
  "5D6B": {
    "w": 191,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      1008,
      16380,
      65532,
      32760,
      65520,
      32752,
      16320,
      16352,
      16380,
      8190,
      4095,
      32760,
      32736,
      16320,
      16256,
      3840
    ],
    "file": "assets/proteins/5D6B.js?v=6029b8c28626"
  },
  "5OU5": {
    "w": 313,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      3840,
      7936,
      7936,
      16334,
      8191,
      8191,
      8191,
      16383,
      65532,
      65528,
      65528,
      65528,
      30712,
      248,
      248,
      240
    ],
    "file": "assets/proteins/5OU5.js?v=69facae8d9f0"
  },
  "5ZWK": {
    "w": 271,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      8176,
      8184,
      16376,
      16380,
      32766,
      65535,
      65535,
      32766,
      32767,
      32767,
      65535,
      16382,
      16380,
      8184,
      8184,
      7928
    ],
    "file": "assets/proteins/5ZWK.js?v=738c2925ed62"
  },
  "6E08": {
    "w": 236,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      2016,
      16368,
      32752,
      32752,
      32760,
      16376,
      16380,
      65535,
      65535,
      65534,
      32764,
      16376,
      16352,
      32512,
      32512,
      31744
    ],
    "file": "assets/proteins/6E08.js?v=d0d2d7e4a9a4"
  },
  "6H7H": {
    "w": 199,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      1016,
      4094,
      8188,
      65534,
      32766,
      16376,
      8184,
      4080,
      4088,
      8184,
      16380,
      32766,
      16383,
      8190,
      4092,
      2040
    ],
    "file": "assets/proteins/6H7H.js?v=0057e4a6d103"
  },
  "8XL9": {
    "w": 270,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      4080,
      4080,
      16380,
      32766,
      32766,
      65535,
      65535,
      16380,
      16380,
      65535,
      65535,
      32766,
      32766,
      16380,
      4080,
      4080
    ],
    "file": "assets/proteins/8XL9.js?v=e583ab27809b"
  },
  "9J7V": {
    "w": 273,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      64,
      496,
      1008,
      14328,
      32764,
      65532,
      32766,
      16383,
      8191,
      4094,
      4094,
      4092,
      4088,
      1008,
      960,
      384
    ],
    "file": "assets/proteins/9J7V.js?v=c5b3560ae49a"
  },
  "P28297": {
    "w": 316,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      88,
      1016,
      1022,
      1023,
      1023,
      49660,
      32764,
      32764,
      32764,
      4080,
      1016,
      504,
      504,
      496,
      240,
      48
    ],
    "file": "assets/proteins/P28297.js?v=ca9c4862ec51"
  },
  "Q00325": {
    "w": 192,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      2046,
      16382,
      32767,
      65534,
      32764,
      8188,
      4094,
      2047,
      4094,
      2044,
      2032,
      736,
      1008,
      4064,
      4032,
      896
    ],
    "file": "assets/proteins/Q00325.js?v=aa13abcea385"
  },
  "Q9LZC3": {
    "w": 257,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      12288,
      15360,
      7680,
      3840,
      2016,
      16368,
      8176,
      6142,
      32767,
      65534,
      65534,
      65534,
      65534,
      32766,
      32764,
      896
    ],
    "file": "assets/proteins/Q9LZC3.js?v=d230f7d3b8df"
  },
  "7NYR": {
    "w": 340,
    "h": 260,
    "x": 0.6241,
    "y": 0.7911,
    "mask": [
      14,
      30,
      62,
      63,
      63,
      126,
      252,
      252,
      248,
      20728,
      65520,
      65520,
      65520,
      65520,
      65472,
      15360
    ],
    "file": "assets/proteins/7NYR.js?v=57a78c8bf804"
  },
  "1NEK": {
    "w": 340,
    "h": 340,
    "x": 0.4164,
    "y": 0.753,
    "mask": [
      5240,
      16124,
      32766,
      32767,
      65535,
      65535,
      32766,
      32766,
      32766,
      16380,
      8188,
      4088,
      4088,
      4088,
      4080,
      2032
    ],
    "file": "assets/proteins/1NEK.js?v=380d74a36c6b"
  },
  "7CUB": {
    "w": 281,
    "h": 340,
    "x": 0.5046,
    "y": 0.5339,
    "mask": [
      7680,
      8064,
      16320,
      16352,
      16380,
      32766,
      32766,
      16382,
      16382,
      16383,
      65535,
      65535,
      65534,
      4064,
      8128,
      1920
    ],
    "file": "assets/proteins/7CUB.js?v=56caf3d0e375"
  },
  "6OQR": {
    "w": 195,
    "h": 340,
    "x": 0.6432,
    "y": 0.8416,
    "mask": [
      8160,
      16368,
      32764,
      32764,
      32767,
      32767,
      32766,
      32766,
      30716,
      30688,
      32704,
      32736,
      65504,
      32736,
      32736,
      16320
    ],
    "file": "assets/proteins/6OQR.js?v=63884933e430"
  },
  "6M32": {
    "w": 340,
    "h": 267,
    "x": 0.3627,
    "y": 0.6888,
    "mask": [
      2048,
      16192,
      32736,
      65504,
      65504,
      65520,
      32764,
      32766,
      32767,
      4095,
      4095,
      2047,
      2047,
      2046,
      1020,
      112
    ],
    "file": "assets/proteins/6M32.js?v=282bd4da87c2"
  },
  "1PCR": {
    "w": 334,
    "h": 340,
    "x": 0.4702,
    "y": 0.6229,
    "mask": [
      1792,
      8128,
      16368,
      32752,
      65532,
      65534,
      32766,
      32766,
      32766,
      32766,
      32766,
      16382,
      32767,
      16383,
      16382,
      6148
    ],
    "file": "assets/proteins/1PCR.js?v=420c95f614d5"
  },
  "6B8H": {
    "w": 340,
    "h": 190,
    "x": 0.4643,
    "y": 0.7781,
    "mask": [
      24576,
      63488,
      63488,
      64542,
      64543,
      64575,
      65151,
      65151,
      65503,
      32767,
      24574,
      8190,
      4084,
      4080,
      1760,
      192
    ],
    "file": "assets/proteins/6B8H.js?v=26d1eb17a70f"
  },
  "4G9K": {
    "w": 340,
    "h": 173,
    "x": 0.614,
    "y": 1.0601,
    "mask": [
      16,
      8184,
      16380,
      32766,
      32766,
      32766,
      32767,
      65535,
      65535,
      65535,
      65535,
      65534,
      32764,
      16380,
      16252,
      512
    ],
    "file": "assets/proteins/4G9K.js?v=780616a63639"
  },
  "2QJP": {
    "w": 340,
    "h": 311,
    "x": 0.501,
    "y": 0.5875,
    "mask": [
      2064,
      32766,
      65535,
      65534,
      65535,
      65534,
      32766,
      65535,
      32766,
      32766,
      32766,
      32766,
      32766,
      32766,
      8184,
      1632
    ],
    "file": "assets/proteins/2QJP.js?v=93b5ffa6f293"
  },
  "1EZV": {
    "w": 300,
    "h": 340,
    "x": 0.6224,
    "y": 0.5535,
    "mask": [
      8064,
      16320,
      32752,
      65520,
      65520,
      65520,
      65520,
      16320,
      16320,
      16320,
      32736,
      65532,
      65535,
      32767,
      60,
      56
    ],
    "file": "assets/proteins/1EZV.js?v=af2d063e411e"
  },
  "7Z10": {
    "w": 284,
    "h": 340,
    "x": 0.5056,
    "y": 0.5121,
    "mask": [
      12,
      254,
      32767,
      32767,
      65535,
      65534,
      65532,
      65532,
      32764,
      32764,
      32764,
      16380,
      4092,
      508,
      496,
      480
    ],
    "file": "assets/proteins/7Z10.js?v=ebf787fffa56"
  },
  "9QDL": {
    "w": 204,
    "h": 340,
    "x": 0.4783,
    "y": 0.7141,
    "mask": [
      192,
      4088,
      16382,
      32766,
      65534,
      65535,
      32767,
      32766,
      32764,
      8184,
      4088,
      4080,
      2032,
      8176,
      4080,
      4032
    ],
    "file": "assets/proteins/9QDL.js?v=3f5d5c5334e5"
  },
  "8V22": {
    "w": 337,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      480,
      8176,
      16368,
      32764,
      32766,
      32767,
      32767,
      32767,
      65534,
      65534,
      65534,
      32766,
      16382,
      8188,
      4088,
      1920
    ],
    "file": "assets/proteins/8V22.js?v=252112c25643"
  },
  "1OFD": {
    "w": 201,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      960,
      2032,
      16376,
      16380,
      65534,
      32767,
      8190,
      4094,
      4032,
      4080,
      16376,
      32764,
      65535,
      32766,
      4094,
      3984
    ],
    "file": "assets/proteins/1OFD.js?v=9c6b5c5ff858"
  },
  "2GDM": {
    "w": 326,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      0,
      496,
      1016,
      2040,
      8184,
      32760,
      32764,
      32764,
      32764,
      32766,
      16382,
      4092,
      4080,
      2032,
      992,
      0
    ],
    "file": "assets/proteins/2GDM.js?v=e38ab0427b39"
  },
  "1N2C": {
    "w": 172,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      960,
      2044,
      4092,
      8184,
      32760,
      65528,
      32760,
      32760,
      8190,
      8190,
      8191,
      8190,
      16376,
      16368,
      16352,
      960
    ],
    "file": "assets/proteins/1N2C.js?v=f0450971a942"
  },
  "1PVD": {
    "w": 210,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      7936,
      16256,
      32752,
      65534,
      32767,
      8190,
      16380,
      16380,
      16380,
      8188,
      16382,
      32766,
      65534,
      65520,
      16256,
      3584
    ],
    "file": "assets/proteins/1PVD.js?v=8efe29ebf595"
  },
  "4W6Z": {
    "w": 305,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      12292,
      16316,
      65535,
      65535,
      65535,
      32766,
      15356,
      0,
      8192,
      32572,
      65535,
      65535,
      65535,
      32766,
      32764,
      28
    ],
    "file": "assets/proteins/4W6Z.js?v=be4487cfe308"
  },
  "1PFK": {
    "w": 287,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      1792,
      8128,
      8160,
      8184,
      8190,
      8191,
      16383,
      32767,
      65534,
      65532,
      65528,
      32760,
      8184,
      2040,
      2040,
      224
    ],
    "file": "assets/proteins/1PFK.js?v=30848e731b71"
  },
  "1IG8": {
    "w": 229,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      96,
      16380,
      16382,
      32766,
      32766,
      32767,
      65535,
      32764,
      32736,
      65520,
      32764,
      8190,
      4094,
      2044,
      1016,
      768
    ],
    "file": "assets/proteins/1IG8.js?v=6fcf964633b9"
  },
  "1YPI": {
    "w": 230,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      192,
      8184,
      8190,
      32766,
      32766,
      16382,
      8190,
      8188,
      8190,
      8191,
      16382,
      32766,
      32766,
      8188,
      4088,
      192
    ],
    "file": "assets/proteins/1YPI.js?v=10b7a10eff45"
  },
  "3PGK": {
    "w": 249,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      576,
      8160,
      32752,
      32764,
      16382,
      32766,
      32767,
      32734,
      32652,
      65472,
      65504,
      16368,
      16368,
      8184,
      1016,
      448
    ],
    "file": "assets/proteins/3PGK.js?v=40c14ed2560e"
  },
  "1ONE": {
    "w": 272,
    "h": 340,
    "x": 0.5,
    "y": 0.5,
    "mask": [
      1408,
      8128,
      16376,
      32764,
      65534,
      32767,
      32767,
      16382,
      16382,
      32767,
      32767,
      65534,
      32764,
      16376,
      8128,
      1408
    ],
    "file": "assets/proteins/1ONE.js?v=63bea2c21854"
  }
};
const PROTEIN_CARTOONS = {
  "5XTD": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "8GS8": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "5XTE": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "5Z62": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "8H9S": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "1OKC": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "2JK4": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "9MNY": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "21OR": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "7WSM": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "3JCU": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "6RQF": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "5ZJI": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "6FKF": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "7A23": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "7JRP": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "7JRO": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "P53007": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "O43772": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "1V4S": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "8W2H": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "4OMT": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "4WNC": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "1Z8D": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "1NI4": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "8ZVW": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "7CE3": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "5DOT": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "1OTH": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "8RUC": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "1JQO": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "6G2D": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "6QFB": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "2VZ8": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "1ACO": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "1AOS": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "1CIV": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "1D3G": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "1FNB": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "1HWK": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "1I0E": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "1QO5": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "1VBG": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "1WYI": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "1YP2": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "2AEB": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "2DFD": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "2H06": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "2NZ2": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "2NZT": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "2XE7": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "4JNK": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "5D6B": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "5OU5": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "5ZWK": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "6E08": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "6H7H": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "8XL9": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "9J7V": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "P28297": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "Q00325": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "Q9LZC3": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "7NYR": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "1NEK": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "7CUB": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "6OQR": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "6M32": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "1PCR": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "6B8H": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "4G9K": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "2QJP": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "1EZV": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "7Z10": {
    "colors": [
      "8a77ce",
      "f0a258",
      "72b7c5"
    ]
  },
  "9QDL": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "8V22": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "1OFD": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "2GDM": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "1N2C": {
    "colors": [
      "498dca",
      "eca04e",
      "55b8a4"
    ]
  },
  "1PVD": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "4W6Z": {
    "colors": [
      "d58253",
      "4fa49e",
      "8e98ca"
    ]
  },
  "1PFK": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "1IG8": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "1YPI": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "3PGK": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  },
  "1ONE": {
    "colors": [
      "37a693",
      "e9a349",
      "829ed1"
    ]
  }
};
// Classic scripts work on GitHub Pages and when opening the folder locally.
// A map redraw and the inspector can request the same pair simultaneously.
const pendingProteinViews = new Set();
function loadProteinViews(model, file) {
  if (pendingProteinViews.has(model)) return;
  pendingProteinViews.add(model);
  const script = document.createElement("script");
  script.src = file;
  script.onload = () => {
    script.remove();
    pendingProteinViews.delete(model);
    // The user may have changed the selection or the style during download.
    for (const figure of inspector.querySelectorAll(".protein-preview")) {
      if (figure.dataset.model === model) {
        figure.querySelector("img").src = proteinProjection(model).url;
      }
    }
    draw();
  };
  script.onerror = () => {
    script.remove();
    // Keep the clickable map symbol and avoid retrying on every animation frame.
    setTimeout(() => pendingProteinViews.delete(model), 15000);
  };
  document.head.append(script);
}

// Representative structures are keyed by reaction code and cell lineage.
// The organism refers to the listed protein, including in heterologous assemblies.
function pdb(id, name, organism, form="", glyph="") {
  return {id,name,organism,form,glyph};
}
function humanPdb(id, name, form="", glyph="") {
  return pdb(id,name,"Human",form,glyph);
}
function proteinModel(accession, name, glyph="", organism="Human") {
  return {accession,name,organism,form:"Predicted single-chain model",glyph};
}
function pdbLookup(name, query=name, glyph="") {
  return {name,query,glyph};
}

const humanRespiratory = {
  I: humanPdb("5XTD","Complex I","","I"),
  II: humanPdb("8GS8","Complex II · Succinate dehydrogenase","","II"),
  III: humanPdb("5XTE","Complex III · Cytochrome bc₁","","III"),
  IV: humanPdb("5Z62","Complex IV · Cytochrome c oxidase","","IV"),
  V: humanPdb("8H9S","Complex V · Mitochondrial ATP synthase","State 1, combined reconstruction","V")
};
const humanFumarase = humanPdb("5D6B","Fumarate hydratase");
const humanMpc = humanPdb("9MNY","MPC1–MPC2","Pyruvate-bound, engineered MPC2. Carrier chains shown.","MPC");
const humanGapdh = humanPdb("4WNC","Glyceraldehyde-3-phosphate dehydrogenase");
const humanLdh = humanPdb("4JNK","Lactate dehydrogenase A","Inhibitor-bound");
const antStructure = pdb("1OKC","Adenine nucleotide translocase","Cattle","Mammalian reference, inhibitor-bound","ANT");

const humanProteinReferences = {
  "Complex I": [humanRespiratory.I],
  "Complex II": [humanRespiratory.II],
  "Complex II / FH": [humanRespiratory.II,humanFumarase],
  "Complex III": [humanRespiratory.III],
  "Complex IV": [humanRespiratory.IV],
  "ATP synthase": [humanRespiratory.V],
  "III / IV / V": [humanRespiratory.III,humanRespiratory.IV,humanRespiratory.V],
  ANT: [antStructure,proteinModel("Q00325","Phosphate carrier · SLC25A3")],
  "ANT / mtCK": [antStructure,pdbLookup("Sarcomeric mitochondrial creatine kinase","CKMT2")],
  VDAC: [humanPdb("2JK4","VDAC1","Outer membrane channel","VDAC")],
  "MPC1/2": [humanMpc],
  SLC25A1: [proteinModel("P53007","Citrate carrier · SLC25A1","CIC")],
  CACT: [proteinModel("O43772","Carnitine–acylcarnitine translocase","CACT")],
  SLC37A4: [humanPdb("21OR","Glucose 6-phosphate transporter · SLC37A4","Glucose 6-phosphate-bound","G6PT")],
  GCK: [humanPdb("1V4S","Glucokinase")],
  HK2: [humanPdb("2NZT","Hexokinase 2")],
  GLUT4: [humanPdb("7WSM","GLUT4","Cytochalasin B-bound")],
  "PFK-1": [humanPdb("8W2H","Liver phosphofructokinase-1 · PFKL","T state")],
  PFKM: [humanPdb("4OMT","Muscle phosphofructokinase-1 · PFKM","Dissociated homodimer")],
  ALDOB: [humanPdb("1QO5","Aldolase B")],
  TPI1: [humanPdb("1WYI","Triosephosphate isomerase")],
  GAPDH: [humanGapdh],
  "GAPDH / ENO": [humanGapdh,pdbLookup("β-Enolase","ENO3 beta enolase")],
  PGK1: [humanPdb("2XE7","Phosphoglycerate kinase 1","3-Phosphoglycerate and ADP-bound")],
  FBP1: [humanPdb("5ZWK","Liver fructose 1,6-bisphosphatase","Fructose 1,6-bisphosphate and AMP-bound")],
  G6PC1: [humanPdb("9J7V","Glucose 6-phosphatase catalytic subunit 1","Apo state")],
  G6PD: [humanPdb("6E08","Glucose 6-phosphate dehydrogenase","Structural NADP⁺-bound")],
  LDH: [humanLdh],
  LDHA: [humanLdh],
  CKM: [humanPdb("1I0E","Muscle creatine kinase")],
  PYGM: [humanPdb("1Z8D","Muscle glycogen phosphorylase","AMP and glucose-bound")],
  PDH: [humanPdb("1NI4","Pyruvate dehydrogenase E1","E1 component of the PDH complex")],
  PC: [humanPdb("8XL9","Pyruvate carboxylase")],
  CS: [humanPdb("8ZVW","Citrate synthase","Oxaloacetate and CoA-bound")],
  ACO2: [pdb("1ACO","Mitochondrial aconitase","Cattle","Mammalian reference, trans-aconitate-bound")],
  IDH3: [humanPdb("7CE3","NAD-dependent isocitrate dehydrogenase","Apo holoenzyme")],
  MDH2: [humanPdb("2DFD","Mitochondrial malate dehydrogenase")],
  FH: [humanFumarase],
  ACLY: [humanPdb("6QFB","ATP citrate lyase","Citrate, CoA and Mg–ADP-bound")],
  ACACA: [humanPdb("6G2D","Acetyl-CoA carboxylase 1","Citrate-stabilized filament")],
  FASN: [pdb("2VZ8","Fatty acid synthase","Pig","Mammalian reference")],
  HMGCR: [humanPdb("1HWK","HMG-CoA reductase","Catalytic domain with atorvastatin")],
  CPS1: [humanPdb("5DOT","Carbamoyl phosphate synthetase 1","Apo state")],
  OTC: [humanPdb("1OTH","Ornithine transcarbamylase","Substrate-analogue bound")],
  ASS1: [humanPdb("2NZ2","Argininosuccinate synthetase","Aspartate and citrulline-bound")],
  ASL: [humanPdb("1AOS","Argininosuccinate lyase")],
  ARG1: [humanPdb("2AEB","Arginase 1","Inhibitor-bound")],
  PRPS1: [humanPdb("2H06","Phosphoribosyl pyrophosphate synthetase 1")],
  DHODH: [humanPdb("1D3G","Dihydroorotate dehydrogenase","Inhibitor-bound construct")]
};

const plantPhotosystems = {
  PSII: pdb("3JCU","Photosystem II–LHCII","Spinach","Plant reference","PSII"),
  b6f: pdb("6RQF","Cytochrome b₆f","Spinach","Plant reference","b₆f"),
  PSI: pdb("5ZJI","Photosystem I–LHCI–LHCII","Maize","Plant reference","PSI"),
  FNR: pdb("1FNB","Ferredoxin–NADP⁺ reductase","Spinach","Plant reference"),
  CF1: pdb("6FKF","Chloroplast F₀F₁ ATP synthase","Spinach","Plant reference","CF₁")
};
const plantRubisco = pdb("8RUC","Rubisco","Spinach","Plant reference, activated with an analogue bound");
// Keep the mitochondrial homolog separate from the chloroplast ATP synthase.
// Reuse the measured coordinates and membrane anchor, retaining the source species.
function plantMitoReference(model, plantQuery) {
  return {...model, plantQuery, form:"Mitochondrial homolog shown for comparison. Plant subunit composition differs."};
}
const plantProteinReferences = {
  "Complex I": [pdb("7A23","Complex I","Brassica oleracea","Plant mitochondrial reference","I")],
  "PRPP synthetase": [pdbLookup("Plant PRPP synthetase","plant ribose phosphate pyrophosphokinase")],
  "Complex II": [plantMitoReference(humanRespiratory.II,"plant mitochondrial succinate dehydrogenase")],
  "Complex III": [pdb("7JRP","Complex III","Mung bean","Complex III₂ extracted from the III₂–IV supercomplex","III")],
  "Complex IV": [pdb("7JRO","Complex IV","Mung bean","Isolated cytochrome c oxidase","IV")],
  "ATP synthase": [plantMitoReference(humanRespiratory.V,"plant mitochondrial ATP synthase")],
  PSII: [plantPhotosystems.PSII],
  "PSII (M)": [plantPhotosystems.PSII],
  "Cyt b₆f": [plantPhotosystems.b6f],
  PSI: [plantPhotosystems.PSI],
  FNR: [plantPhotosystems.FNR],
  "PSI / FNR": [plantPhotosystems.PSI,plantPhotosystems.FNR],
  "b₆f / PSI / FNR (CAM)": [plantPhotosystems.b6f,plantPhotosystems.PSI,plantPhotosystems.FNR],
  "b₆f / PSI (M)": [plantPhotosystems.b6f,plantPhotosystems.PSI,plantPhotosystems.FNR],
  "CF₀CF₁": [plantPhotosystems.CF1],
  "CF₀CF₁ (M)": [plantPhotosystems.CF1],
  "PSI Cyclic / CF₁": [plantPhotosystems.PSI,plantPhotosystems.b6f,plantPhotosystems.CF1],
  PRK: [pdb("6H7H","Redox-sensitive phosphoribulokinase","Arabidopsis")],
  AGPase: [pdb("1YP2","ADP-glucose pyrophosphorylase","Potato","Small-subunit homotetramer")],
  ICL: [proteinModel("P28297","Glyoxysomal isocitrate lyase","","Arabidopsis")],
  MLS: [proteinModel("Q9LZC3","Glyoxysomal malate synthase","","Arabidopsis")],
  Rubisco: [plantRubisco],
  "Rubisco (O₂)": [plantRubisco],
  PEPC: [pdb("1JQO","C4 phosphoenolpyruvate carboxylase","Maize")],
  PPDK: [pdb("1VBG","Pyruvate phosphate dikinase","Maize")],
  "NADP-MDH": [pdb("1CIV","Chloroplast NADP-dependent malate dehydrogenase","Flaveria bidentis","C4 plant reference")],
  "NADP-ME": [pdb("5OU5","Photosynthetic NADP-dependent malic enzyme","Maize")]
};

function escapeProteinText(text) {
  const entities={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};
  return String(text).replace(/[&<>"']/g,ch=>entities[ch]);
}

const proteinStyles = {cartoon:"Cartoon", surface:"Space-filling"};
const proteinStyleKey = "metabolic-atlas.protein-style";
let proteinStyle="cartoon";
try {
  if(localStorage.getItem(proteinStyleKey)==="surface") proteinStyle="surface";
} catch { /* Private or local-file contexts may disable storage. */ }

function proteinStyleControl() {
  return `<div class="protein-style" role="group" aria-label="Protein display on map and in details">
    ${Object.entries(proteinStyles).map(([style,label])=>
      `<button type="button" data-protein-style="${style}" aria-pressed="${style===proteinStyle}">${label}</button>`
    ).join("")}
  </div>`;
}

function proteinProjection(model) {
  const surface=PROTEIN_SURFACES[model];
  if(surface?.file && !surface.url) loadProteinViews(model,surface.file);
  return proteinStyle==="cartoon" ? PROTEIN_CARTOONS[model] : surface;
}

function proteinColorKey(model) {
  if(proteinStyle==="surface") return "Atoms colored by chain";
  return ["α-helix","β-strand","Loop"].map((label,i)=>
    `<span style="--swatch:#${PROTEIN_CARTOONS[model].colors[i]}">${label}</span>`
  ).join("");
}

function changeProteinStyle(event) {
  const button=event.target.closest("button[data-protein-style]");
  if(!button || button.dataset.proteinStyle===proteinStyle) return;
  proteinStyle=button.dataset.proteinStyle;
  try { localStorage.setItem(proteinStyleKey,proteinStyle); } catch {}
  document.querySelectorAll("[data-protein-style]").forEach(item=>{
    item.setAttribute("aria-pressed",String(item.dataset.proteinStyle===proteinStyle));
  });
  // Keep the user's current compound, map position and scroll offset.
  for(const figure of inspector.querySelectorAll(".protein-preview")) {
    const {model}=figure.dataset;
    const img=figure.querySelector("img");
    const url=proteinProjection(model).url;
    if(url) img.src=url;
    img.alt=proteinStyles[proteinStyle]+" projection of "+img.dataset.name;
    figure.querySelector(".protein-colors").innerHTML=proteinColorKey(model);
  }
  draw();
}
document.querySelector(".map-key").addEventListener("click",changeProteinStyle);
inspector.addEventListener("click",changeProteinStyle);

function proteinReferenceRow(entry) {
  const {id,accession,name,organism,form,query,plantQuery}=entry;
  const description=[organism,form].filter(Boolean).join(" · ");
  const archive="https://www.rcsb.org";
  const link=(url, label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const links=id
    ? link(`${archive}/structure/${id}`,`PDB ${id}`)+link(`${archive}/3d-view/${id}`,"3D view")
    : accession ? link(`https://alphafold.ebi.ac.uk/entry/${accession}`,"AlphaFold DB")
    : link(`${archive}/search?q=${encodeURIComponent(query)}`,"Search RCSB PDB");
  const plantLink=plantQuery ? link(`${archive}/search?q=${encodeURIComponent(plantQuery)}`,"Search plant structures") : "";
  const model=id || accession;
  const projection=proteinProjection(model);
  const depiction=projection ? `<figure class="protein-preview" data-model="${model}">
    <img loading="lazy" ${projection.url ? `src="${projection.url}"` : ""} data-name="${escapeProteinText(name)}" alt="${proteinStyles[proteinStyle]} projection of ${escapeProteinText(name)}">
    <figcaption><div class="protein-colors">${proteinColorKey(model)}</div>
      ${id ? "Experimental coordinates · PDB " + id : "Predicted coordinates · " + accession}</figcaption></figure>` : "";
  return `<li><span class="protein-name">${escapeProteinText(name)}</span>
    ${description ? `<small>${escapeProteinText(description)}</small>` : ""}
    ${depiction}<div class="protein-links">${links}${plantLink}</div></li>`;
}

function matchPlantProteinCode(isPlant, code) {
  if (!isPlant) return code;
  // The suffix only identifies the leaf compartment or photosynthetic pathway.
  return code.replace(/^(PRK|AGPase|PEPC|NADP-ME) \((?:CAM|BS)\)$/, "$1");
}

function proteinEntries(reaction) {
  if(reaction.proteins)return reaction.proteins;
  const isPlant=["plantLeaf","c4Leaf","plantSeed","camLeaf"].includes(activeSceneId);
  const table=isPlant ? plantProteinReferences : humanProteinReferences;
  const base=reaction.proteinKey || matchPlantProteinCode(isPlant,reaction.code);
  const specific=Object.hasOwn(table,base) ? table[base] : null;
  // Some transport steps denote movement with no specific protein assigned.
  if(!specific && reaction.transport && /^(?:CO₂ entry|Plasmodesmata|(?:Ala|Malate|Glucose) export|(?:Gly|Ser) transport|2-Oxoglutarate supply|Photorespiratory N recovery|Vacuolar malate|Starch carbon export)/i.test(reaction.code)) return [];
  return specific || [pdbLookup(reaction.code,reaction.name)];
}

function proteinReferences(reaction, selectedProtein) {
  const entries=proteinEntries(reaction);
  if(!entries.length) return "";
  const model=selectedProtein?.slice(reaction.code.length+1);
  const ordered=entries.slice();
  const chosen=model ? ordered.findIndex(entry=>(entry.glyph || entry.id || entry.accession)===model) : -1;
  if(chosen>0)ordered.unshift(...ordered.splice(chosen,1));
  return `<section class="protein-references" aria-label="Protein structures">
    <div class="kicker">Protein structure${entries.length>1 ? "s" : ""}</div>
    ${entries.some(e=>proteinProjection(e.id || e.accession)) ? proteinStyleControl() : ""}
    <ul>${ordered.map(proteinReferenceRow).join("")}</ul>
  </section>`;
}

const proteinSurfaceImages = new Map();

function membraneProteinSurface(reaction,glyph) {
  const entry=proteinEntries(reaction).find(record=>record.glyph===glyph);
  const model=entry?.id || entry?.accession;
  const surface=PROTEIN_SURFACES[model];
  if(!surface || typeof Image==="undefined") return null;
  // Both projections share the same footprint, anchor and hit mask. Keep the
  // previous image until the selected style has decoded, even on rapid toggles.
  const key=proteinStyle+":"+model;
  let image=proteinSurfaceImages.get(key);
  if(!image) {
    const url=proteinProjection(model).url;
    if(!url) return null;
    image=new Image();
    image.onload=()=>draw();
    image.src=url;
    proteinSurfaceImages.set(key,image);
  }
  if(!image.naturalWidth) image=proteinSurfaceImages.get((proteinStyle==="cartoon" ? "surface:" : "cartoon:")+model);
  return image?.naturalWidth ? {...surface,image} : null;
}

// ===== Expansion: layers, pathway focus, categorized cross-links, curved regulation arcs, search & card helpers =====
const layers={reg:false,mode:false,cross:false};
let activePathway=null;

const modeColors={cat:"#3f78b5",ana:"#d9782d",amph:"#8a96a6"};
const modeNames={cat:"Catabolic / oxidative",ana:"Anabolic / biosynthetic",amph:"Amphibolic / interconversion"};
const crossColors={carbon:"#1f8a70",nitrogen:"#c97a16",redox:"#7950c9",energy:"#c04379"};
const crossNames={carbon:"Carbon skeleton",nitrogen:"Nitrogen donor",redox:"Reducing power (NADPH/NADH/e⁻)",energy:"Energy / nucleotide carrier"};

const pathwayCatalog=[
  ["Glycolysis","Glycolysis",r=>/Glycolysis/i.test(r.pathway||"") || r.code==="LDH"],
  ["Gluconeogenesis","Gluconeogenesis",r=>/Gluconeogenesis/i.test(r.pathway||"") || ["LDH","VDAC","MPC1/2","MDH2","GK"].includes(r.code)],
  ["Glycogen","Glycogen & dietary sugars",r=>/Glycogen|Dietary hexose/i.test(r.pathway||"")],
  ["Pentose phosphate","Pentose phosphate pathway",r=>/Pentose phosphate|Nucleotide precursor/i.test(r.pathway||"")],
  ["TCA cycle","TCA cycle & PDH",r=>r.group==="core" || r.code==="PDH" || r.code==="VDAC" || r.code==="MPC1/2"],
  ["Fatty acid","Fatty acid synthesis",r=>/Fatty acid synthesis|Fatty acid activation|Citrate–pyruvate/i.test(r.pathway||"") || r.code==="SLC25A1" || r.code==="ACLY"],
  ["β-Oxidation","Carnitine shuttle & β-oxidation",r=>/Carnitine|β-Oxidation/i.test(r.pathway||"")],
  ["Ketogenesis","Ketogenesis",r=>/Ketogenesis/i.test(r.pathway||"")],
  ["Triacylglycerol","TAG & Phospholipids",r=>/Triacylglycerol|Glycerophospholipid|Lipolysis|Glycerol/i.test(r.pathway||"")],
  ["Cholesterol","Cholesterol & Bile acids",r=>/Cholesterol|Bile acid/i.test(r.pathway||"")],
  ["Urea cycle","Urea cycle & Nitrogen",r=>/Urea cycle|Nitrogen|Transamination/i.test(r.pathway||"")],
  ["Serine","Amino acids, 1C, GSH & heme",r=>/Serine|One-carbon|Sulfur|Antioxidant|Heme|Aromatic|Branched|Propionyl|Amino acid/i.test(r.pathway||"")],
  ["De novo purine","Purine metabolism",r=>/purine|AMP synthesis|GMP synthesis/i.test(r.pathway||"")],
  ["De novo pyrimidine","Pyrimidine & dNTPs",r=>/pyrimidine|Deoxyribonucleotide/i.test(r.pathway||"")],
  ["Oxidative phosphorylation","Oxidative phosphorylation",r=>/Electron transport|Oxidative phosphorylation|ATP export/i.test(r.pathway||"") || r.code==="Complex II"]
];
function matchesPathway(r) {
  if(!activePathway) return true;
  const entry=pathwayCatalog.find(([k])=>k===activePathway);
  return entry ? entry[2](r) : true;
}
function nodeInActivePathway(id) {
  if(!activePathway) return true;
  return reactions.some(r=>matchesPathway(r) && [r.from,r.to,r.input,r.output,...(r.links||[])].includes(id));
}

// Accurate cross-link detection including auxiliary `links` (NADPH, UTP, CTP, PRPP, Gln, Gly, Asp, Fum, QH2, NADH, ScoA)
function reactionGroups(r) {
  const gs=new Set([r.group]);
  for(const id of [r.from,r.to,r.input,r.output,...(r.links||[])].filter(Boolean)) {
    if(nodes[id]) gs.add(nodes[id].group);
  }
  return gs;
}
function isCross(r) {
  if(r._cross===undefined) r._cross=Boolean(r.crossType) || reactionGroups(r).size>1;
  return r._cross;
}
function inferCrossType(r) {
  if(r.crossType) return r.crossType;
  const all=[r.from,r.to,r.input,r.output,...(r.links||[])];
  if(all.some(id=>["nadph","nadhM","qh2"].includes(id))) return "redox";
  if(all.some(id=>["utp","ctp","atpM","atpC","prpp"].includes(id))) return "energy";
  if(all.some(id=>["glnC","glnM","aspC","aspUrea","asp","gluC","gluM","nh4M"].includes(id))) return "nitrogen";
  return "carbon";
}
function edgeColor(r) {
  if(fuel && reactions[fuel.gate]===r && fuel.key!=="redox")return fuel.key==="high"?"#b05147":"#187052";
  if(fuel && fuel.active.has(r.code))return fuel.color;
  if(guidedHighlight?.codes.has(r.code)) return guidedHighlight.color;
  if(layers.cross && isCross(r)) return crossColors[inferCrossType(r)];
  if(layers.mode) return modeColors[r.mode] || modeColors.amph;
  return groups[r.group].color;
}

// Resolve control targets once
const controlItems=controls.map((c,k)=>({...c,index:reactions.findIndex(r=>r.code===c.target),k}));
const regulatedRxnSet=new Set(controlItems.filter(c=>c.index>=0).map(c=>c.index));
for(const c of controlItems) if(c.index<0) console.warn("Control target not found:",c.target);
for(const c of controlItems) {
  const localSiblings=controlItems.filter(o=>o.index===c.index && !(o.src && o.arc!=null));
  c.localSlot=localSiblings.indexOf(c);
  c.localCount=localSiblings.length;
}
function controlVisible(c) {
  if(c.index<0) return false;
  if(fuel) return fuelRule(c);
  const r=reactions[c.index];
  if(activePathway && !matchesPathway(r)) return false;
  if(!activeGroup) return true;
  return r.group===activeGroup || (c.src && nodes[c.src].group===activeGroup);
}
function controlFocusState(c) {
  if(fuel?.regulator===c)return "active";
  if(!selection) return "normal";
  if(selection.type==="reaction" && selection.id===c.index) return "active";
  if(selection.type==="node" && c.src===selection.id) return "active";
  return "dim";
}
function drawOverlays() {
  const z=camera.zoom*mapFrame().scale/planScale;
  for(const [id,n] of Object.entries(nodes)) {
    if(!n.same) continue;
    const picked=selection?.type==="node" && (selection.id===id || selection.id===n.same);
    if(!picked) continue;
    const a=points[id],b=points[n.same];
    ctx.save();ctx.globalAlpha=.72;ctx.setLineDash([2,4]);ctx.strokeStyle="#6f7f90";ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.restore();
  }
  for(const c of controlItems) c.visible=false;
  if(!layers.reg && !fuel) return;

  const localByRxn=new Map();
  for(const c of controlItems) {
    if(!controlVisible(c)) continue;
    if(!(c.src && c.arc!=null)) {
      if(!localByRxn.has(c.index)) localByRxn.set(c.index,[]);
      localByRxn.get(c.index).push(c);
    }
  }
  for(const [rIdx, list] of localByRxn.entries()) {
    const center=edges[rIdx].center;
    const anyActive=list.some(c=>controlFocusState(c)==="active");
    const allDim=list.every(c=>controlFocusState(c)==="dim");
    list.forEach((c,k)=>{
      const offset=(k-(list.length-1)/2)*15*z;
      c.labelPoint={x:center.x+offset,y:center.y-17*z};
      c.visible=true;
      c.isArc=false;
      const bx=center.x+(k-(list.length-1)/2)*11*z, by=center.y;
      const col=c.sign>0 ? "#2c8a56" : "#c83e37";
      ctx.save();
      ctx.globalAlpha=allDim ? .22 : anyActive ? 1 : .9;
      ctx.beginPath();ctx.arc(bx,by,5.4,0,Math.PI*2);ctx.fillStyle="#fff";ctx.fill();
      ctx.beginPath();ctx.arc(bx,by,4.5,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();
      ctx.strokeStyle="#fff";ctx.lineWidth=1.35;
      ctx.beginPath();ctx.moveTo(bx-2.4,by);ctx.lineTo(bx+2.4,by);
      if(c.sign>0){ctx.moveTo(bx,by-2.4);ctx.lineTo(bx,by+2.4);}
      ctx.stroke();
      ctx.restore();
    });
  }

  for(const c of controlItems) {
    if(!controlVisible(c) || !(c.src && c.arc!=null)) continue;
    const start=points[c.src], end=edges[c.index].center;
    const dx=end.x-start.x, dy=end.y-start.y, dist=Math.hypot(dx,dy)||1;
    if(dist<12*z) continue;
    const nx=dy/dist, ny=-dx/dist;
    const bow=clamp(dist*Math.abs(c.arc),26*z,155*z)*Math.sign(c.arc);
    const ctrl={x:(start.x+end.x)/2+nx*bow, y:(start.y+end.y)/2+ny*bow};
    const pt=t=>({x:(1-t)*(1-t)*start.x+2*(1-t)*t*ctrl.x+t*t*end.x, y:(1-t)*(1-t)*start.y+2*(1-t)*t*ctrl.y+t*t*end.y});
    const tan=t=>({x:2*(1-t)*(ctrl.x-start.x)+2*t*(end.x-ctrl.x), y:2*(1-t)*(ctrl.y-start.y)+2*t*(end.y-ctrl.y)});
    const t0=clamp(10*z/dist,0.02,0.18), t1=clamp(1-11*z/dist,0.82,0.98);
    const pStart=pt(t0), pEnd=pt(t1), mid=pt(0.5);
    const te=tan(t1), tlen=Math.hypot(te.x,te.y)||1, ux=te.x/tlen, uy=te.y/tlen;
    const subCtrl={
      x:(1-t0)*(1-t1)*start.x+((1-t0)*t1+t0*(1-t1))*ctrl.x+t0*t1*end.x,
      y:(1-t0)*(1-t1)*start.y+((1-t0)*t1+t0*(1-t1))*ctrl.y+t0*t1*end.y
    };

    c.labelPoint=mid; c.visible=true; c.isArc=true;
    const state=controlFocusState(c);
    const color=c.sign>0 ? "#2c8a56" : "#c83e37";
    const haloColor=c.sign>0 ? "#e6f6ec" : "#fdecea";
    const alphaLine=state==="active" ? 1 : state==="dim" ? .18 : .78;
    const lw=state==="active" ? 2.6 : 1.65;

    ctx.save();
    ctx.lineCap="round";
    ctx.globalAlpha=alphaLine*.85;
    ctx.strokeStyle=haloColor; ctx.lineWidth=lw+3.0;
    ctx.beginPath(); ctx.moveTo(pStart.x,pStart.y); ctx.quadraticCurveTo(subCtrl.x,subCtrl.y,pEnd.x,pEnd.y); ctx.stroke();

    ctx.globalAlpha=alphaLine;
    ctx.strokeStyle=color; ctx.fillStyle=color; ctx.lineWidth=lw;
    ctx.setLineDash(c.kind.startsWith("Covalent") ? [2,3] : [6,3.5]);
    ctx.beginPath(); ctx.moveTo(pStart.x,pStart.y); ctx.quadraticCurveTo(subCtrl.x,subCtrl.y,pEnd.x,pEnd.y); ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath(); ctx.arc(pStart.x,pStart.y,2.4,0,Math.PI*2); ctx.fill();

    if(c.sign>0) {
      const sz=state==="active" ? 8 : 6.8;
      ctx.beginPath();
      ctx.moveTo(pEnd.x+ux*2, pEnd.y+uy*2);
      ctx.lineTo(pEnd.x-ux*sz-uy*sz*.52, pEnd.y-uy*sz+ux*sz*.52);
      ctx.lineTo(pEnd.x-ux*sz+uy*sz*.52, pEnd.y-uy*sz-ux*sz*.52);
      ctx.closePath(); ctx.fill();
    } else {
      const bar=state==="active" ? 6.5 : 5.4;
      ctx.lineWidth=state==="active" ? 3.0 : 2.3;
      ctx.beginPath();
      ctx.moveTo(pEnd.x-uy*bar, pEnd.y+ux*bar);
      ctx.lineTo(pEnd.x+uy*bar, pEnd.y-ux*bar);
      ctx.stroke();
    }

    const rBadge=state==="active" ? 6.4 : 5.0;
    ctx.beginPath(); ctx.arc(mid.x,mid.y,rBadge+1.2,0,Math.PI*2); ctx.fillStyle="#fff"; ctx.fill();
    ctx.beginPath(); ctx.arc(mid.x,mid.y,rBadge,0,Math.PI*2); ctx.fillStyle=color; ctx.fill();
    ctx.strokeStyle="#fff"; ctx.lineWidth=state==="active" ? 1.65 : 1.35;
    const arm=rBadge*.52;
    ctx.beginPath(); ctx.moveTo(mid.x-arm,mid.y); ctx.lineTo(mid.x+arm,mid.y);
    if(c.sign>0){ctx.moveTo(mid.x,mid.y-arm);ctx.lineTo(mid.x,mid.y+arm);}
    ctx.stroke();
    ctx.restore();
  }
}
const ctlLabels=controlItems.map(c=>{
  const button=makeLabel("reaction",Math.max(0,c.index),`${c.sign>0 ? "⊕" : "⊖"} ${c.label}`,`${c.label} ${c.sign>0 ? "activates" : "inhibits"} ${c.target}`,reactions[Math.max(0,c.index)].group);
  button.classList.add("ctl");button.dataset.sign=String(c.sign);button.dataset.ctl="1";
  return button;
});
function addControlCandidates(candidates) {
  controlItems.forEach((c,i)=>{
    if(!c.visible) {ctlLabels[i].hidden=true;return;}
    const state=controlFocusState(c);
    const op=state==="active" ? 1 : (c.isArc ? alpha(1.15,1.6) : alpha(1.05,1.45))*(state==="dim" ? .28 : 1);
    candidates.push({button:ctlLabels[i],p:c.labelPoint,opacity:op,offset:c.isArc ? -12 : -8,priority:state==="active" ? 4.5 : c.isArc ? 2.6 : 2.9});
  });
}
function referenceLink(r) {
  if(r.course)return '<span class="source">'+r.course+'</span>'+(r.paper?'<a class="source" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC'+r.paper+'/" target="_blank" rel="noopener noreferrer">Supporting article ↗</a>':'');
  if(r.code==="β-Oxidation" && activeSceneId==="muscle") return '<a class="source" href="https://reactome.org/content/detail/R-HSA-169270" target="_blank" rel="noopener noreferrer">Reactome · ETF and ubiquinone</a>';
  if(r.code.startsWith("ORNT1·")) return '<a class="source" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1218800/" target="_blank" rel="noopener noreferrer">Ornithine–citrulline exchange study</a>';
  if(r.ref) return `<a class="source" href="https://reactome.org/content/detail/R-HSA-${r.ref}" target="_blank" rel="noopener noreferrer">View Reactome entry</a>`;
  if(r.kegg) return `<a class="source" href="https://www.kegg.jp/pathway/${r.kegg}" target="_blank" rel="noopener noreferrer">View KEGG pathway ${r.kegg}</a>`;
  return "";
}
function controlRow(c,side) {
  const src=c.source && regulationSources[c.source];
  const cite=src ? (src.url ? `<a class="source" href="${src.url}" target="_blank" rel="noopener noreferrer">${src.label}</a>` : `<span class="source">${src.label}</span>`) : "";
  return `<li data-sign="${c.sign}"><b>${c.sign>0 ? "⊕" : "⊖"} ${side==="target" ? c.label : reactions[c.index].name}</b> <small>${c.kind}</small><p>${c.text}</p>${side==="source" ? `<button type="button" class="fuel-link" data-locate-control="${c.target}">Locate ${c.target} →</button>` : ""}${cite}</li>`;
}
function reactionBadges(r) {
  const spans=[...reactionGroups(r)].map(id=>groups[id].name);
  const cType=isCross(r) ? inferCrossType(r) : null;
  const parts=[`<span class="badge"><i class="role-dot" style="background:${modeColors[r.mode]}"></i>${modeNames[r.mode]}</span>`];
  if(r.multi) parts.push(`<span class="badge badge-multi">Multiple steps (condensed)</span>`);
  if(cType) parts.push(`<span class="badge" style="border-color:${crossColors[cType]}55;color:${crossColors[cType]}">Cross-link · ${crossNames[cType]}</span>`);
  const spanLine=spans.length>1 ? `<p class="chem-note" style="margin:4px 0 0">Connects: ${spans.join(" ↔ ")}</p>` : "";
  return `<div class="badge-row">${parts.join("")}</div>${spanLine}`;
}
function stepsPreview(r) {
  if(!r.steps?.length) return "";
  return `<details class="full-structure"><summary>Constituent steps (${r.steps.length})</summary><ul class="step-list">${r.steps.map(s=>`<li>${s}</li>`).join("")}</ul></details>`;
}
function controlSection(r) {
  const index=reactions.indexOf(r), incoming=controlItems.filter(c=>c.index===index);
  if(!incoming.length) return "";
  const openAttr=layers.reg || fuel ? " open" : "";
  return `<details class="full-structure"${openAttr}><summary>Allosteric &amp; covalent control (${incoming.length})</summary><ul class="control-list">${incoming.map(c=>controlRow(c,"target")).join("")}</ul></details>`;
}
function nodeStructure(nodeId,id) {
  const n=nodes[nodeId], rd=typeof rdkitStructures!=="undefined" && rdkitStructures[id];
  if(rd) {
    const bits=[];
    if(rd.formula) bits.push(`<div><b>Molecular formula</b> ${rd.formula}</div>`);
    if(molecules[id]?.note) bits.push(`<div>${molecules[id].note}</div>`);
    if(rd.smiles) bits.push(`<div class="smiles-line"><b>Isomeric SMILES:</b> <code>${rd.smiles}</code></div>`);
    return `<section class="chem-node" aria-label="Molecular structure"><div class="kicker">Molecular structure · ACS 1996</div>
      <figure class="chem-molecule chem-svg-well">${rd.svg}<figcaption>${molecules[id]?.name || n.name}</figcaption></figure>
      ${bits.length ? `<details class="full-structure"><summary>Structure &amp; formula notes</summary><div class="chem-note">${bits.join("")}</div></details>` : ""}</section>`;
  }
  if(molecules[id]) return `<section class="chem-node" aria-label="Molecular structure"><div class="kicker">Molecular structure</div>${structureCard([id])}
      ${molecules[id].note ? `<details class="full-structure"><summary>Structure notes</summary><p class="chem-note">${molecules[id].note}</p></details>` : ""}</section>`;
  if(n.info && !n.desc)return "";
  return `<section class="chem-node" aria-label="Description"><div class="kicker">Description</div><p class="chem-note">${n.desc || "Conceptual / macromolecular species."}</p></section>`;
}
function nodeInfo(nodeId) {
  const n=nodes[nodeId];
  const acts=controlItems.filter(c=>c.src===nodeId);
  const hubs=[...new Set(reactions.filter(r=>[r.from,r.to,r.input,r.output,...(r.links||[])].includes(nodeId)).map(r=>groups[r.group].name))];
  return `${n.info ? `<p class="node-info">${n.info}</p>` : ""}
    ${hubs.length>1 ? `<p class="role-line">Appears in: ${hubs.join(", ")}</p>` : ""}
    ${n.same ? `<p class="chem-note">Drawn in two places for readability; same metabolite pool as <b>${nodes[n.same].label||nodes[n.same].name}</b> (highlighted by dotted link).</p>` : ""}
    ${acts.length ? `<details class="full-structure"><summary>Regulates (${acts.length})</summary><ul class="control-list">${acts.map(c=>controlRow(c,"source")).join("")}</ul></details>` : ""}`;
}
function focusNode(id) {
  focusMapPoint(points[id],"node",id);
}
function guideTarget(code) {
  const index=reactions.findIndex(r=>r.code===code);
  if(index>=0) focusRegulatedReaction(index);
}
const guideList=document.querySelector("#guideList");
for(const [title,text,code] of guide) {
  const button=document.createElement("button");
  button.type="button";button.innerHTML=`<b>${title}</b><small>${text}</small>`;
  button.addEventListener("click",()=>{if(width<700) document.querySelector("#guidePanel").open=false;guideTarget(code);});
  guideList.append(button);
}

// Search the displayed names, common abbreviations and stored structure IDs.
function searchKey(value){
  return String(value).normalize("NFKC").toLowerCase()
    .replace(/α/g,"alpha").replace(/β/g,"beta").replace(/γ/g,"gamma")
    .replace(/[⁺+]/g,"plus").replace(/[^a-z0-9]/g,"");
}
const commonNames={
  kiv:["KIV","L-valine"],kmv:["KMV","L-isoleucine"],kic:["KIC","L-leucine"],
  g6p:["G6P"],g1p:["G1P"],f6p:["F6P"],fbp:["FBP","F1,6BP"],gap:["GAP","G3P","GA3P"],
  pg3:["3PG"],pg2:["2PG"],bpg:["1,3-BPG"],oaa:["OAA"],akg:["2-oxoglutarate","α-KG"],
  acoa:["AcCoA"],cit:["L-citrulline"],qh2:["QH₂"],g3p:["Glycerol-3-phosphate","Gro3P"],
  gsh:["GSH"],glc:["Glucose"],rubp:["RuBP"],r5p:["R5P"],pyr:["Pyr"],glu:["Glu"],
  gln:["Gln"],asp:["Asp"],ala:["Ala"],lac:["Lactate"],amp:["AMP"],atp:["ATP"],adp:["ADP"]
};
function clearSearch(){
  const input=document.querySelector("#mapSearch"),results=document.querySelector("#searchResults");
  input.value="";
  input.setAttribute("aria-expanded","false");
  input.removeAttribute("aria-activedescendant");
  results.hidden=true;
  results.innerHTML="";
}
(function initSearch() {
  const input=document.querySelector("#mapSearch"), results=document.querySelector("#searchResults");
  input.placeholder="Search name or PDB ID";
  input.setAttribute("role","combobox");
  input.setAttribute("aria-label",input.placeholder);
  input.setAttribute("aria-autocomplete","list");
  input.setAttribute("aria-controls","searchResults");
  results.setAttribute("role","listbox");
  let cursor=-1;
  function highlight(index){
    if(!results.querySelector("button"))return;
    cursor=index;
    const rows=results.querySelectorAll("button");
    rows.forEach((row,i)=>row.setAttribute("aria-selected",String(i===cursor)));
    input.setAttribute("aria-activedescendant",rows[cursor].id);
    rows[cursor].scrollIntoView({block:"nearest"});
  }
  function hide(){
    results.hidden=true;
    input.setAttribute("aria-expanded","false");
    input.removeAttribute("aria-activedescendant");
    cursor=-1;
  }
  function update() {
    const q=searchKey(input.value);
    hide();results.innerHTML="";
    if(!q)return;
    const hits=searchItems.map(item=>{
      const rank=item.terms.some(t=>t===q)?0:item.terms.some(t=>t.startsWith(q))?1:
        item.terms.some(t=>t.includes(q))?2:item.hay.includes(q)?3:4;
      return {...item,rank};
    }).filter(it=>it.rank<4).sort((a,b)=>a.rank-b.rank);
    if(!hits.length) results.innerHTML='<div class="search-empty">No match in this map</div>';
    for(const [i,hit] of hits.entries()){
      const btn=document.createElement("button");
      btn.type="button";btn.id="search-hit-"+i;btn.setAttribute("role","option");
      btn.tabIndex=-1;
      btn.innerHTML=`<b>${hit.title}</b><small>${hit.sub}</small>`;
      btn.addEventListener("click",()=>{
        clearSearch();input.blur();
        if(guidedTour)dismissGuidedTour();
        if(fuel)closeFuel(false);
        if(hit.type==="node")return focusNode(hit.id);
        // An exact structure ID should bring up that model, even in a multi-enzyme step.
        const reaction=reactions[hit.id];
        const entry=proteinEntries(reaction).find(e=>searchKey(e.id || e.accession || "")===q);
        if(!entry)return focusRegulatedReaction(hit.id);
        const key=reaction.code+"/"+(entry.glyph || entry.id || entry.accession);
        const point=proteinHits.find(item=>item.key===key)?.p || edges[hit.id]?.center;
        focusMapPoint(point,"reaction",hit.id,key);
      });
      results.append(btn);
    }
    results.hidden=false;
    input.setAttribute("aria-expanded","true");
    results.scrollTop=0;
  }
  input.addEventListener("input",update);
  input.addEventListener("focus",update);
  input.addEventListener("keydown",e=>{
    if(e.key==="Escape"){e.stopPropagation();e.preventDefault();clearSearch();input.blur();return;}
    if(e.key==="Tab"){hide();return;}
    if(results.hidden || e.isComposing)return;
    const rows=results.querySelectorAll("button");
    if(!rows.length)return;
    if(e.key==="Enter"){e.preventDefault();rows[Math.max(0,cursor)].click();}
    else if(e.key==="ArrowDown" || e.key==="ArrowUp"){
      e.preventDefault();
      highlight(cursor<0 ? (e.key==="ArrowDown"?0:rows.length-1) : (cursor+(e.key==="ArrowDown"?1:-1)+rows.length)%rows.length);
    }
  });
  document.addEventListener("pointerdown",e=>{if(!e.target.closest(".search-box"))hide();});
})();

for (const [id,group] of Object.entries(groups)) {
  const button=document.createElement("button");
  button.innerHTML=`<i class="dot" style="--color:${group.color}"></i>${group.name}`;
  button.dataset.group=id;
  button.setAttribute("aria-pressed","false");
  button.addEventListener("click",()=>{
    activeGroup=activeGroup===id ? null : id;
    if(guidedTour) dismissGuidedTour();
    if(activeGroup){activePathway=null;if(typeof pathSelect!=="undefined")pathSelect.value="";}
    for (const item of legend.children) if(item.dataset.group!==undefined) item.setAttribute("aria-pressed",String(item.dataset.group===activeGroup));
    if(typeof updateLayerKey==="function")updateLayerKey();
    draw();
  });
  legend.append(button);
}

function zoomLimits(){
  return {min:.86,max:Math.max(7.5,60/mapFrame().scale)};
}
function constrainPan(){
  const f=mapFrame(), z=target.zoom;
  // Keep part of the drawing reachable even after a long touch gesture.
  const x=(f.bounds.width+4)*f.scaleX*z/2 + width*.32;
  const y=(f.bounds.height+3)*f.scale*z/2 + Math.max(18,height-controlsBottom()-60)*.32;
  target.panX=clamp(target.panX,-x,x);
  target.panY=clamp(target.panY,-y,y);
}
// ===== Expansion: layer buttons & interactive pathway selector =====
const layerDefs=[["reg","Regulation","Show curved allosteric, feedback & covalent regulation"],["mode","Catabolic vs anabolic","Colour reactions by oxidation or biosynthesis"],["cross","Cross-links","Highlight and categorise cross-pathway couplings"]];
const layerKey=document.querySelector("#layerKey");
function updateLayerKey() {
  const parts=[];
  if(layers.cross) {
    parts.push(...Object.entries(crossNames).map(([k,v])=>`<span><i style="background:${crossColors[k]}"></i>${v}</span>`));
  }
  if(layers.mode && !layers.cross) {
    parts.push(...Object.entries(modeNames).map(([k,v])=>`<span><i style="background:${modeColors[k]}"></i>${v}</span>`));
  }
  if(layers.reg) {
    parts.push(`<span><i class="sw-up"></i>⊕ activation arc</span><span><i class="sw-down"></i>⊖ feedback / inhibition arc</span><span class="muted">click enzyme or effector to spotlight</span>`);
  }
  if(activePathway) {
    const label=pathwayCatalog.find(([k])=>k===activePathway)?.[1]||activePathway;
    parts.push(`<span class="muted">Pathway focus: <b>${label}</b></span>`);
  }
  layerKey.innerHTML=parts.join("");layerKey.hidden=!parts.length;
  updateResetFiltersBtn();
}
function hasActiveFilters() {
  return Boolean(activeGroup || activePathway || activeHormone || layers.reg || layers.mode || layers.cross);
}
function updateResetFiltersBtn() {
  if(typeof resetFiltersBtn!=="undefined") resetFiltersBtn.hidden=!hasActiveFilters();
}
function resetAllFilters() {
  activeGroup=null;
  activePathway=null;
  pathSelect.value="";
  layers.reg=false;
  layers.mode=false;
  layers.cross=false;
  for(const item of legend.children) {
    if(item.dataset.group!==undefined || item.classList.contains("layer-button")) {
      item.setAttribute("aria-pressed","false");
    }
  }
  if(activeHormone) setHormone(null);
  updateLayerKey();
  renderInspector();
  draw();
}
const layerSeparator=document.createElement("span");layerSeparator.className="layer-sep";legend.append(layerSeparator);
for(const [key,name,tip] of layerDefs) {
  const button=document.createElement("button");
  button.type="button";button.className="layer-button";button.dataset.layer=key;button.textContent=name;button.title=tip;button.setAttribute("aria-pressed","false");
  button.addEventListener("click",()=>{
    if(guidedTour) dismissGuidedTour();
    // Both of these layers encode a category through stroke color.
    if(!layers[key] && (key==="mode" || key==="cross")){
      const other=key==="mode" ? "cross" : "mode";
      layers[other]=false;
      legend.querySelector('[data-layer="'+other+'"]').setAttribute("aria-pressed","false");
    }
    layers[key]=!layers[key];
    button.setAttribute("aria-pressed",String(layers[key]));
    updateLayerKey();renderInspector();draw();
  });
  legend.append(button);
}
const pathSelect=document.createElement("select");
pathSelect.className="pathway-select";
pathSelect.setAttribute("aria-label","Focus on a specific pathway");
pathSelect.innerHTML='<option value="">Pathway: All</option>'+pathwayCatalog.map(([k,label])=>`<option value="${k}">${label}</option>`).join("");
pathSelect.addEventListener("change",()=>{
  if(guidedTour) dismissGuidedTour();
  showFilters(false);
  activePathway=pathSelect.value || null;
  if(activePathway) {
    activeGroup=null;
    for(const item of legend.children) if(item.dataset.group!==undefined) item.setAttribute("aria-pressed","false");
  }
  updateLayerKey();draw();
});
legend.append(pathSelect);
const resetFiltersBtn=document.createElement("button");
resetFiltersBtn.type="button";
resetFiltersBtn.className="reset-filters-btn";
resetFiltersBtn.textContent="Reset filters";
resetFiltersBtn.title="Clear active group, pathway, layer and hormone filters";
resetFiltersBtn.hidden=true;
resetFiltersBtn.addEventListener("click",resetAllFilters);
legend.append(resetFiltersBtn);

const filterToggle=document.createElement("button");
filterToggle.type="button";
filterToggle.className="filters-toggle";
filterToggle.setAttribute("aria-expanded","false");
filterToggle.textContent="Filters ▾";
legend.append(filterToggle);
function showFilters(open) {
  legend.classList.toggle("expanded",open);
  filterToggle.setAttribute("aria-expanded",String(open));
  filterToggle.textContent=open ? "Filters ▴" : "Filters ▾";
}
filterToggle.addEventListener("click",()=>showFilters(!legend.classList.contains("expanded")));
legend.addEventListener("click",event=>{
  if(event.target.closest("button:not(.filters-toggle)"))showFilters(false);
});
document.addEventListener("pointerdown",event=>{
  if(!legend.contains(event.target))showFilters(false);
});
const mapPanels=[hormonePanel,document.querySelector("#guidePanel"),document.querySelector(".map-key")];
for(const panel of mapPanels) panel.addEventListener("toggle",()=>{
  if(!panel.open)return;
  for(const other of mapPanels)if(other!==panel)other.open=false;
  showFilters(false);
});
function controlsBottom(){
  if(fuel)return Math.max(48,document.querySelector(".map-heading").offsetHeight+16,document.querySelector(".toolbar").offsetTop+35);
  return legend.offsetTop+(width<=1100 ? 32 : legend.offsetHeight);
}

function zoomBy(factor,x=mapFrame().x,y=mapFrame().y) {
  const frame=mapFrame(), {min,max}=zoomLimits();
  const next=clamp(target.zoom*factor,min,max), ratio=next/target.zoom;
  target.panX=(x-frame.x)*(1-ratio)+target.panX*ratio;
  target.panY=(y-frame.y)*(1-ratio)+target.panY*ratio;
  target.zoom=next;
  constrainPan();
  draw();
}
function fitAll() {
  if(fuel)closeFuel();
  mapBounds=null;
  Object.assign(target,initial);
  closePopup();
  for(const panel of mapPanels)panel.open=false;
  showFilters(false);
  if(guidedHighlight)fitGuidedStep();
}
document.querySelector("#zoomIn").addEventListener("click",()=>zoomBy(1.23));
document.querySelector("#zoomOut").addEventListener("click",()=>zoomBy(1/1.23));
document.querySelector("#reset").addEventListener("click",fitAll);
function wheelZoom(event) {
  event.preventDefault();
  const bounds=canvas.getBoundingClientRect();
  const delta=event.deltaY*(event.deltaMode===1 ? 16 : event.deltaMode===2 ? height : 1);
  zoomBy(Math.exp(-clamp(delta,-160,160)*(event.ctrlKey ? .009 : .0023)),event.clientX-bounds.left,event.clientY-bounds.top);
}
const pointers=new Map();
let suppressClick=false;
function resetPointers(){
  pointers.clear();
  gesture=null;
  suppressClick=false;
}
function gestureCenter(){
  const [a,b]=pointers.values();
  return b ? {x:(a.x+b.x)/2,y:(a.y+b.y)/2,span:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y))} : a;
}
function beginGesture(event){
  if(event.button!==0 || pointers.size>=2)return;
  if(!pointers.size)suppressClick=false;
  pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  gesture={...gestureCenter(),dragging:suppressClick || pointers.size>1};
  if(pointers.size>1)suppressClick=true;
  event.target.setPointerCapture(event.pointerId);
}
function moveGesture(event){
  if(!pointers.has(event.pointerId))return;
  pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  const point=gestureCenter(), dx=point.x-gesture.x,dy=point.y-gesture.y;
  if(!gesture.dragging && Math.hypot(dx,dy)<5)return;
  suppressClick=true;
  if(point.span && gesture.span)zoomBy(point.span/gesture.span,gesture.x,gesture.y);
  target.panX+=dx;target.panY+=dy;
  constrainPan();
  gesture={...point,dragging:true};
  draw();
}
function endGesture(event){
  if(!pointers.delete(event.pointerId))return;
  const clicked=event.type==="pointerup" && !suppressClick && !gesture.dragging;
  gesture=pointers.size ? {...gestureCenter(),dragging:true} : null;
  if (clicked && event.currentTarget===canvas) pickMapItem(event);
}
for(const surface of [canvas,labels]){
  surface.addEventListener("wheel",wheelZoom,{passive:false});
  surface.addEventListener("pointerdown",beginGesture);
  surface.addEventListener("pointermove",moveGesture);
  for(const event of ["pointerup","pointercancel","lostpointercapture"])surface.addEventListener(event,endGesture);
}
window.addEventListener("blur",resetPointers);
labels.addEventListener("click",event=>{
  if(suppressClick && event.detail!==0){event.preventDefault();event.stopPropagation();}
},true);
function segmentDistance(x,y,a,b) {
  const dx=b.x-a.x,dy=b.y-a.y;
  const t=clamp(((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);
  return Math.hypot(x-a.x-t*dx,y-a.y-t*dy);
}
function pickMapItem(event){
  const bounds=canvas.getBoundingClientRect(),x=event.clientX-bounds.left,y=event.clientY-bounds.top;
  const hit=edges.map(({center,path,satellites},i)=>{
    const d=Math.min(...path.slice(1).map((p,j)=>segmentDistance(x,y,path[j],p)),
      ...satellites.map(({attach})=>segmentDistance(x,y,center,attach)));
    const route=fuel?.trace?.find(step=>step.i===i)?.geometry;
    const branch=route?Math.min(...route.slice(1).map((p,j)=>segmentDistance(x,y,route[j],p))):Infinity;
    return {i,d:Math.min(d,branch)};
  }).sort((a,b)=>a.d-b.d)[0];
  const protein=hitMembraneProtein(x,y);
  if (protein)select("reaction",protein.index,protein.key);
  else if (hit?.d<10) {
    const point=edges[hit.i].center;
    if((width<680 && camera.zoom*mapFrame().scale<17) || point.x<0 || point.x>width ||
       point.y<controlsBottom() || point.y>height)focusRegulatedReaction(hit.i);
    else select("reaction",hit.i);
  }
  else closePopup();
}
new ResizeObserver(()=>{
  const bounds=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
  const previous=width && height ? mapFrame() : null;
  width=bounds.width; height=bounds.height;
  if(previous && width && height && target.zoom>1 && !guidedHighlight){
    const f=mapFrame(), ratio=f.scale/previous.scale;
    const z=Math.min(target.zoom,zoomLimits().max);
    const change=ratio*z/target.zoom;
    target.panX*=change;
    target.panY*=change;
    target.zoom=z;
    Object.assign(camera,target);
  }
  mapBounds=null;
  if(target.zoom<=1) {
    target.panX=0;
    target.panY=0;
  }
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  render();
  if(guidedHighlight) fitGuidedStep();
  if(fuel)fitFuel();
}).observe(canvas);
// ===== Macro Organismal Overview (Human · Biosphere · Plant) =====
const OVERVIEW_ORGANS = {
  brain: {
    name: "Brain",
    organism: "Human",
    color: "#8e7cc3",
    role: "Obligate oxidative consumer (~20% of resting O₂ uptake)",
    fed: "Uses blood glucose almost exclusively (~120 g/day) via GLUT1/GLUT3, oxidizing it completely through glycolysis, the TCA cycle, and OXPHOS.",
    fasting: "Continues to use glucose during an overnight fast. During prolonged fasting, liver-derived β-hydroxybutyrate and acetoacetate supply much of its energy.",
    enzymes: "Hexokinase I, PDH, SCOT (OXCT1), Complexes I–V"
  },
  muscle: {
    name: "Skeletal Muscle",
    organism: "Human",
    color: "#c9855a",
    role: "Mechanical work, glycogen store (~400 g) & protein reserve",
    fed: "Insulin recruits GLUT4 to the plasma membrane, promoting glucose uptake, glycogen storage (GYS1), and protein synthesis.",
    fasting: "Resting muscle shifts toward fatty acid oxidation as insulin falls. Contracting muscle can mobilize glycogen and export lactate and alanine.",
    enzymes: "GLUT4, Creatine kinase (CKM), PYGM, Glycerol 3-P shuttle, SCOT"
  },
  adipose: {
    name: "Adipose Tissue",
    organism: "Human",
    color: "#d49b6a",
    role: "Primary long-term triacylglycerol reservoir",
    fed: "Insulin promotes GLUT4 glucose uptake and lipoprotein lipase (LPL) clearance of liver VLDL to store triacylglycerol.",
    fasting: "Reduced insulin restraint permits adipose lipolysis. Adrenergic signaling also promotes release of fatty acids and glycerol.",
    enzymes: "LPL, ATGL, HSL, Perilipin-1"
  },
  kidney: {
    name: "Kidney",
    organism: "Human",
    color: "#6b9db8",
    role: "Nitrogenous waste excretion, acid–base balance & fasting gluconeogenesis",
    fed: "Excretes hepatic urea and urate while reabsorbing filtered glucose.",
    fasting: "Contributes 20–40% of systemic glucose production during prolonged fasting via renal gluconeogenesis from glutamine and lactate.",
    enzymes: "Glutaminase, PEPCK, G6PC1, SGLT2"
  },
  pancreas: {
    name: "Pancreas (Islets)",
    organism: "Human",
    color: "#6d9c92",
    role: "Endocrine glucose sensor and systemic metabolic coordinator",
    fed: "β cells sense elevated blood glucose through its metabolism by glucokinase. ATP-sensitive K⁺ channels close, depolarization opens Ca²⁺ channels, and insulin is released.",
    fasting: "α-Cells secrete glucagon when blood glucose falls, switching hepatic metabolism toward glucose export, β-oxidation, and ketogenesis.",
    enzymes: "Glucokinase, ATP-sensitive K⁺ channels, voltage-gated Ca²⁺ channels"
  },
  seed: {
    name: "Oilseed / Root",
    organism: "Plant",
    color: "#c08e44",
    role: "Heterotrophic sink tissue & germination reserve",
    fed: "In daylight, roots and developing seeds import phloem sucrose from photosynthetic leaves to fuel growth and storage.",
    fasting: "During germination in darkness, oilseeds convert stored triacylglycerol into sucrose via glyoxysomal β-oxidation and the glyoxylate cycle (isocitrate lyase & malate synthase).",
    enzymes: "Lipases, Isocitrate lyase (ICL), Malate synthase (MS), PEPCK"
  }
};

let overviewState = { human: "fed", plant: "light", organ: null, signal: "auto", paused: false };

function overviewMicrobes() {
  // Each specimen opens the same cell map as the main navigation.
  const specimen=(scene,col,row,color,name,topic,art)=>`
    <g class="ov-node ov-specimen" data-scene="${scene}"
       role="button" aria-label="Open ${name} map, ${topic}" style="color:${color};--col:${col};--row:${row}">
      <rect class="ov-specimen-hit" x="-76" y="-44" width="152" height="124" rx="14" fill="transparent"/>
      <g class="ov-specimen-art" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${art}</g>
      <text class="ov-specimen-name" y="51" fill="currentColor"><tspan${scene==="bacterium"?' font-style="italic"':""}>${name}</tspan> →</text>
      <text class="ov-specimen-topic" y="68">${topic}</text>
    </g>`;
  const dots=(points,fill,r=1.25)=>points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join("");
  const gradient=(id,a,b,c)=>`<radialGradient id="ov-${id}" cx=".36" cy=".28" r=".82">
    <stop stop-color="${a}"/><stop offset=".7" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  const ecoli=`
    <path d="M-19 9C-43 -9 -41 21 -60 8M-24 14C-41 10 -40 36 -61 25M-19 21C-31 26 -28 38 -47 34M7 11C27 9 22 27 43 19"
      fill="none" stroke="#4a9997" stroke-width="1.55"/>
    <g transform="translate(5 -2) rotate(-24)">
      <path d="M-36 -10l-6 -4M-17 -17l-1 -5M-3 -16l2 -6M14 -16l3 -5M34 -11l5 -4M38 5l7 3M13 16l4 5M-6 17l-2 5" stroke="#439895" stroke-width="1.4"/>
      <rect x="-39" y="-17" width="78" height="34" rx="17" fill="url(#ov-teal)" stroke="#187d7d" stroke-width="1.8"/>
      <rect x="-35" y="-13" width="70" height="26" rx="13" stroke="#4caaa2" fill="none"/>
      <path d="M-31 -7Q-28 -12 -21 -12H14" stroke="#fff" stroke-width="2.1" opacity=".87" fill="none"/>
      <path d="M-17 -3C-14 -15 -8 12 -1 3S9 -8 14 2S23 -4 16 -5S8 12 0 1S-10 -5 -11 2S-22 4 -17 -3Z" fill="none" stroke="#217c8b" stroke-width="1.55"/>
      ${dots([[-27,3],[-24,-5],[-18,8],[-7,-8],[1,8],[9,-9],[23,6],[27,-2],[21,-8]],"#248786")}
    </g>`;
  const yeast=`
    <g transform="translate(0 -4) rotate(-12) scale(.96)">
      <ellipse cx="26" cy="-15" rx="15" ry="14" fill="url(#ov-gold)" stroke="#b57c27" stroke-width="1.8"/>
      <ellipse cx="27" cy="-15" rx="11" ry="10" fill="none" stroke="#d39744"/>
      <circle cx="30" cy="-16" r="5" fill="#fff5cd" stroke="#d6a059"/>
      <ellipse cx="-9" cy="3" rx="30" ry="34" fill="url(#ov-gold)" stroke="#ad762c" stroke-width="1.9"/>
      <ellipse cx="-9" cy="3" rx="26.5" ry="30" stroke="#cf913f" fill="none"/>
      <ellipse cx="-1" cy="7" rx="13" ry="15" fill="#fff7d9" stroke="#cf994b" stroke-width="1.25"/>
      <circle cx="-19" cy="-6" r="8.5" fill="url(#ov-violet)" stroke="#805995" stroke-width="1.3"/>
      <circle cx="-16.5" cy="-5" r="3.2" fill="#996ab1"/>
      <path d="M-31 -13Q-25 -24 -13 -25" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M-27 10Q-22 9 -20 16T-27 10M-5 -15Q1 -18 6 -12T-5 -15" fill="#ec9d50" stroke="#b56b32" stroke-width="1.3"/>
      <path d="M13 -17Q19 -12 20 -6" stroke="#b47c31" stroke-width="2.4" fill="none"/>
      ${dots([[-16,23],[-30,1],[10,-3],[-10,-17],[4,23],[21,-19]],"#bd7e35",1.4)}
    </g>`;
  const purple=`
    <path d="M-28 13C-54 18 -32 -12 -58 -14" stroke="#8760a7" fill="none" stroke-width="1.9"/>
    <g transform="translate(3 -1) rotate(-22)">
      <rect x="-39" y="-21" width="78" height="42" rx="21" fill="url(#ov-violet)" stroke="#734b95" stroke-width="1.8"/>
      <rect x="-35" y="-17" width="70" height="34" rx="17" stroke="#9a6ab3" fill="none" stroke-width="1.3"/>
      <path d="M-30 -11Q-26 -16 -18 -16H12" stroke="#fff" stroke-width="2.4" opacity=".85" fill="none"/>
      <g stroke="#80539d" stroke-width="1.15">
        ${dots([[-26,1],[-18,-8],[-15,8],[-5,-6],[-2,6],[8,-8],[11,7],[21,-6],[25,5]],"url(#ov-vesicle)",4.7)}
      </g>
    </g>`;
  const green=`
    <g transform="translate(-4 -1) rotate(-22)">
      <rect x="-39" y="-18" width="78" height="36" rx="18" fill="url(#ov-lime)" stroke="#518242" stroke-width="1.8"/>
      <rect x="-35" y="-14" width="70" height="28" rx="14" fill="none" stroke="#74a560"/>
      <g fill="#72a850" stroke="#427739" stroke-width="1">
        ${[-16,0,16].map(x=>`<ellipse cx="${x}" cy="-9.5" rx="6.4" ry="2.6"/><ellipse cx="${x}" cy="9.5" rx="6.4" ry="2.6"/>`).join("")}
        <ellipse cx="-29" cy="0" rx="2.6" ry="6"/><ellipse cx="29" cy="0" rx="2.6" ry="6"/>
      </g>
      <path d="M-19 1Q-12 -6 -6 0T6 0T18 0" stroke="#467e58" stroke-width="1.7" fill="none"/>
    </g>
    <g fill="url(#ov-sulfur)" stroke="#c49425" stroke-width="1.1">
      <circle cx="26" cy="15" r="5.5"/><circle cx="39" cy="7" r="4"/><circle cx="13" cy="24" r="3.8"/>
    </g>`;
  return `
    <g class="ov-microbes" text-anchor="middle" role="group" aria-label="Microbes">
      <defs>
        ${gradient("water","#fff","#f6fbfb","#eff7f7")}
        ${gradient("teal","#effff7","#a1e0d8","#6bbcb8")}
        ${gradient("gold","#fffce4","#f9daa0","#e6ad61")}
        ${gradient("violet","#faeeff","#d3b7e5","#af88ce")}
        ${gradient("vesicle","#faf1ff","#b589cd","#9669b0")}
        ${gradient("lime","#f7ffe4","#c7e6a6","#97c080")}
        ${gradient("sulfur","#fffbd5","#f9d657","#e8b331")}
      </defs>
      <rect class="ov-microbes-bg" x="438" y="298" width="324" height="328" rx="22" fill="url(#ov-water)" stroke="#c8dedf" stroke-width="1.3"/>
      <text x="457" y="332" text-anchor="start" class="ov-panel-title">Microbes</text>
      <g class="ov-node ov-featured" data-micro="cycle" role="button" aria-haspopup="dialog" aria-label="Explore microbes in the nitrogen cycle">
        <rect x="608" y="310" width="138" height="31" rx="15.5" fill="#fff" stroke="#41888b" stroke-width="1.4"/>
        <text x="677" y="330" class="ov-pill-cta" fill="#176367">Nitrogen cycle →</text>
      </g>
      ${specimen("bacterium",0,0,"#126569","E. coli","Nitrogen regulation",ecoli)}
      ${specimen("yeast",1,0,"#86521e","Budding yeast","Ethanol fermentation",yeast)}
      ${specimen("purpleBacteria",0,1,"#69438a","Purple bacteria","P870 · Cyclic flow",purple)}
      ${specimen("greenSulfur",1,1,"#38612f","Green sulfur bacteria","P840 · Sulfide oxidation",green)}
    </g>`;
}

function buildOverviewHTML() {
  return `
  <div class="ov-wrap">
    <div class="ov-stage" data-section="human">
      <div class="ov-sections" role="group" aria-label="Overview region">
        <button type="button" data-region="human" aria-pressed="true">Human</button>
        <button type="button" data-region="cycle" aria-pressed="false">Full cycle</button>
        <button type="button" data-region="plant" aria-pressed="false">Plant</button>
        <button type="button" data-region="microbes" aria-pressed="false">Microbes</button>
      </div>
      <svg id="overviewSvg" class="ov-svg" viewBox="-50 0 1300 650" role="group" aria-label="Human, plant and microbial metabolism in the biosphere">
        <defs>
          <linearGradient id="ovHumanCardBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fcfdfe"/>
            <stop offset="100%" stop-color="#f6f9fc"/>
          </linearGradient>
          <linearGradient id="ovPlantCardBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fbfefc"/>
            <stop offset="100%" stop-color="#f3faf5"/>
          </linearGradient>
          <linearGradient id="ovBodyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f2f6fb"/>
            <stop offset="100%" stop-color="#e8eff7"/>
          </linearGradient>
          <linearGradient id="ovLiverGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#d8f0ea"/>
            <stop offset="100%" stop-color="#bfe5dc"/>
          </linearGradient>
          <linearGradient id="ovLeafGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#d7f2df"/>
            <stop offset="100%" stop-color="#b4e4c4"/>
          </linearGradient>
          <radialGradient id="ovSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffe794" stop-opacity="0.95"/>
            <stop offset="60%" stop-color="#ffe794" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#ffe794" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="ovSoilGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f6efe6"/>
            <stop offset="100%" stop-color="#efe5d8"/>
          </linearGradient>

          <marker id="ovArrTeal" viewBox="0 0 10 10" refX="7.8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M1.2,1.6 L8.6,5 L1.2,8.4 z" fill="#328477"/>
          </marker>
          <marker id="ovArrAmber" viewBox="0 0 10 10" refX="7.8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M1.2,1.6 L8.6,5 L1.2,8.4 z" fill="#c6782b"/>
          </marker>
          <marker id="ovArrBlue" viewBox="0 0 10 10" refX="7.8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M1.2,1.6 L8.6,5 L1.2,8.4 z" fill="#4b72a6"/>
          </marker>
          <marker id="ovArrGreen" viewBox="0 0 10 10" refX="7.8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M1.2,1.6 L8.6,5 L1.2,8.4 z" fill="#348c58"/>
          </marker>
          <marker id="ovArrPurple" viewBox="0 0 10 10" refX="7.8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M1.2,1.6 L8.6,5 L1.2,8.4 z" fill="#7a66ab"/>
          </marker>
          <filter id="ovShadow" x="-18%" y="-18%" width="136%" height="136%">
            <feDropShadow dx="0" dy="2" stdDeviation="3.2" flood-color="#233046" flood-opacity="0.09"/>
          </filter>
        </defs>

        <!-- ===== LEFT PANEL: HUMAN ===== -->
        <g class="ov-person">
        <rect x="28" y="24" width="444" height="602" rx="22" fill="url(#ovHumanCardBg)" stroke="#dce4ee" stroke-width="1.3"/>
        <text x="54" y="60" class="ov-panel-title">Human</text>

        <!-- Graceful minimalist anatomical silhouette -->
        <g class="ov-silhouette">
          <!-- Head -->
          <path d="M230,118 C252,118 266,136 264,160 C262,180 248,195 230,196 C212,195 198,180 196,160 C194,136 208,118 230,118 Z"
                fill="url(#ovBodyGrad)" stroke="#c2cfde" stroke-width="1.5"/>
          <!-- Neck, shoulders, arms, torso & upper legs -->
          <path d="M216,192 C216,204 212,211 200,214 C174,218 156,228 148,248 L124,334 C120,346 132,354 142,344 L166,274 C169,268 171,274 171,286 L168,368 C166,392 162,418 164,442 C166,464 176,474 186,476 L192,584 C193,596 212,596 214,584 L224,474 C226,468 234,468 236,474 L246,584 C248,596 267,596 268,584 L274,476 C284,474 294,464 296,442 C298,418 294,392 292,368 L289,286 C289,274 291,268 294,274 L318,344 C328,354 340,346 336,334 L312,248 C304,228 286,218 260,214 C248,211 244,204 244,192 Z"
                fill="url(#ovBodyGrad)" stroke="#c2cfde" stroke-width="1.5" stroke-linejoin="round"/>
        </g>

        <!-- Dynamic Human Bloodstream Flows -->
        <g id="ovHumanFlows"></g>
        <g id="ovSignalFlows" pointer-events="none"></g>

        <!-- Clickable Human Organs -->
        <!-- Brain -->
        <g class="ov-node" data-organ="brain" tabindex="0" role="button" aria-label="Brain metabolism">
          <path d="M206,154 C205,137 217,128 230,128 C243,128 255,137 254,154 C253,165 243,170 230,169 C217,170 207,165 206,154 Z"
                fill="#ede7f8" stroke="#8e7cc3" stroke-width="1.7" filter="url(#ovShadow)"/>
          <path d="M214,148 C218,140 227,140 230,147 C233,140 242,140 246,148" fill="none" stroke="#8e7cc3" stroke-width="1.15" opacity="0.65"/>
          <text x="230" y="156" text-anchor="middle" class="ov-organ-sm" fill="#4f3e80">Brain</text>
        </g>

        <!-- Liver (FEATURED: clicks directly into Hepatocyte intracellular map) -->
        <g class="ov-node ov-featured" data-scene="liver" tabindex="0" role="button" aria-label="Open Human Hepatocyte intracellular map">
          <path d="M180,296 C179,272 206,262 252,270 C262,272 263,286 250,296 C232,310 210,322 188,319 C180,318 180,306 180,296 Z"
                fill="url(#ovLiverGrad)" stroke="#267d70" stroke-width="2.2" filter="url(#ovShadow)"/>
          <text x="214" y="294" text-anchor="middle" class="ov-organ-main" fill="#175249">Liver</text>
          <!-- Sleek entry pill -->
          <line x1="181" y1="286" x2="148" y2="262" stroke="#267d70" stroke-width="1.2" stroke-dasharray="3,2"/>
          <rect x="48" y="242" width="110" height="30" rx="15" fill="#ffffff" stroke="#267d70" stroke-width="1.5" filter="url(#ovShadow)"/>
          <text x="103" y="261" text-anchor="middle" class="ov-pill-cta" fill="#1b6358">Hepatocyte →</text>
        </g>

        <!-- Pancreas -->
        <g class="ov-node" data-organ="pancreas" tabindex="0" role="button" aria-label="Pancreas metabolism">
          <path d="M222,334 C222,324 236,321 258,323 C274,324 282,328 282,334 C282,340 272,344 256,343 C236,342 222,342 222,334 Z"
                fill="#e9f4f1" stroke="#6c9c92" stroke-width="1.5" filter="url(#ovShadow)"/>
          <text x="252" y="337" text-anchor="middle" class="ov-organ-xs" fill="#2e5e55">Pancreas</text>
        </g>

        <!-- Kidney -->
        <g class="ov-node" data-organ="kidney" tabindex="0" role="button" aria-label="Kidney metabolism">
          <path d="M248,376 C258,366 286,368 290,386 C293,404 274,416 254,410 C244,407 246,397 251,392 C246,387 243,381 248,376 Z"
                fill="#e7f1f8" stroke="#5b8dad" stroke-width="1.6" filter="url(#ovShadow)"/>
          <text x="270" y="394" text-anchor="middle" class="ov-organ-xs" fill="#2e5773">Kidney</text>
        </g>

        <!-- Adipose Tissue -->
        <g class="ov-node" data-organ="adipose" tabindex="0" role="button" aria-label="Adipose tissue metabolism">
          <rect x="174" y="382" width="58" height="44" rx="14" fill="#fbf2e6" stroke="#d49b6a" stroke-width="1.6" filter="url(#ovShadow)"/>
          <circle cx="188" cy="395" r="5" fill="#f3d8b7" opacity="0.85"/>
          <circle cx="218" cy="414" r="5.5" fill="#f3d8b7" opacity="0.85"/>
          <text x="203" y="408" text-anchor="middle" class="ov-organ-xs" fill="#7d4f24">Adipose</text>
        </g>

        <!-- Skeletal Muscle (FEATURED: clicks directly into Skeletal Myocyte map) -->
        <g class="ov-node ov-featured" data-scene="muscle" tabindex="0" role="button" aria-label="Open Human Skeletal Myocyte intracellular map">
          <line x1="322" y1="304" x2="348" y2="292" stroke="#b86b3a" stroke-width="1.2" stroke-dasharray="3,2"/>
          <rect x="346" y="274" width="112" height="32" rx="16" fill="#ffffff" stroke="#b86b3a" stroke-width="1.6" filter="url(#ovShadow)"/>
          <text x="402" y="294" text-anchor="middle" class="ov-pill-cta" fill="#854820">Myocyte →</text>
        </g>

        </g>
        <!-- ===== CENTER: BIOSPHERE CYCLE ===== -->
        <g class="ov-biosphere">
          <g transform="translate(0 -60)">
            <!-- Sun with soft radial glow -->
            <circle cx="600" cy="148" r="54" fill="url(#ovSunGlow)" id="ovSunHalo"/>
            <circle cx="600" cy="148" r="24" fill="#fff2c4" stroke="#e3a734" stroke-width="1.8"/>
            <circle cx="600" cy="148" r="16" fill="#ffdf7d"/>
            <g stroke="#e3a734" stroke-width="1.9" stroke-linecap="round" id="ovSunSpokes">
              <line x1="600" y1="112" x2="600" y2="119"/><line x1="600" y1="177" x2="600" y2="184"/>
              <line x1="564" y1="148" x2="571" y2="148"/><line x1="629" y1="148" x2="636" y2="148"/>
              <line x1="574" y1="122" x2="579" y2="127"/><line x1="621" y1="169" x2="626" y2="174"/>
              <line x1="626" y1="122" x2="621" y2="127"/><line x1="579" y1="169" x2="574" y2="174"/>
            </g>
          </g>
          <text x="600" y="143" text-anchor="middle" class="ov-bio-sub">Sunlight · hν</text>
          <path id="ovSunRay1" d="M640,94 Q707,110 768,150" fill="none" stroke="#e3a734" stroke-width="2" stroke-dasharray="4,4"/>
          <path id="ovSunRay2" d="M634,110 Q710,139 768,178" fill="none" stroke="#e3a734" stroke-width="1.6" stroke-dasharray="4,4"/>

          <text x="600" y="179" text-anchor="middle" class="ov-cycle-lbl" fill="#23663e">O₂ + Organic Fuel</text>
          <path d="M758,239 C670,200 530,200 442,239" fill="none" stroke="#348c58" stroke-width="2.5" marker-end="url(#ovArrGreen)"/>
          <text x="600" y="197" text-anchor="middle" class="ov-eq-muted" fill="#356d4c">6 CO₂ + 6 H₂O + hν → C₆H₁₂O₆ + 6 O₂</text>

          <text x="600" y="251" text-anchor="middle" class="ov-bio-title">Biosphere</text>
          <text x="600" y="271" text-anchor="middle" class="ov-bio-sub">Carbon &amp; oxygen</text>

          <path d="M442,281 C530,320 670,320 758,281" fill="none" stroke="#4b72a6" stroke-width="2.5" marker-end="url(#ovArrBlue)"/>
          <text x="600" y="333" text-anchor="middle" class="ov-cycle-lbl" fill="#2c5080">CO₂ + H₂O</text>
          <text x="600" y="351" text-anchor="middle" class="ov-eq-muted" fill="#365c88">C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ATP</text>
        </g>

        ${overviewMicrobes()}

        <!-- ===== RIGHT PANEL: PLANT ===== -->
        <g class="ov-plant">
        <rect x="728" y="24" width="444" height="602" rx="22" fill="url(#ovPlantCardBg)" stroke="#d4e6db" stroke-width="1.3"/>
        <text x="754" y="60" class="ov-panel-title">Plant</text>

        <!-- Soft organic soil horizon -->
        <path d="M729,496 Q950,474 1171,496 L1171,604 C1171,616 1161,625 1149,625 L751,625 C739,625 729,616 729,604 Z"
              fill="url(#ovSoilGrad)" stroke="#e4d8c7" stroke-width="1"/>

        <!-- Botanical Plant Illustration -->
        <g class="ov-plant-body">
          <!-- Graceful branching roots -->
          <path d="M950,492 C940,524 912,550 882,576 M950,492 C954,532 948,566 956,598 M950,492 C970,526 1002,548 1034,572 M920,542 C902,546 888,554 874,560 M984,538 C1002,540 1018,548 1032,556 M948,552 C936,566 926,578 918,590"
                fill="none" stroke="#bfa07c" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Smooth slightly curved vascular stem -->
          <path d="M945,494 C943,404 944,316 950,214 C950,208 957,208 958,214 C955,316 956,404 959,494 Z"
                fill="#cde7d4" stroke="#5b9c72" stroke-width="1.5"/>
          <!-- Lower left balanced leaf -->
          <path d="M946,354 C896,330 842,334 816,368 C850,394 904,390 946,368 Z"
                fill="#e2f4e7" stroke="#6aa87e" stroke-width="1.5"/>
          <path d="M944,361 Q888,360 828,368 M896,361 L874,348 M894,363 L870,378"
                fill="none" stroke="#6aa87e" stroke-width="1" opacity="0.7"/>
          <!-- Upper small sprout bud -->
          <path d="M952,212 C944,186 926,172 912,174 C920,192 936,204 950,214 Z"
                fill="#dff3e5" stroke="#6aa87e" stroke-width="1.4"/>
        </g>

        <!-- Dynamic Plant Vascular & Gas Flows -->
        <g id="ovPlantFlows"></g>

        <!-- Clickable Hero Leaf (C3 Leaf + C4 Kranz Leaf pills) -->
        <g class="ov-node ov-featured" data-scene="plantLeaf" tabindex="0" role="button" aria-label="Open C3 Plant Leaf Mesophyll Cell map">
          <path d="M956,264 C990,196 1072,168 1146,196 C1122,268 1046,306 958,280 Z"
                fill="url(#ovLeafGrad)" stroke="#287f4f" stroke-width="2.2" filter="url(#ovShadow)"/>
          <path d="M959,272 Q1046,240 1134,202 M1008,252 L1034,218 M1046,236 L1080,210 M1018,252 L1056,264 M1058,236 L1092,244"
                fill="none" stroke="#287f4f" stroke-width="1.15" opacity="0.65"/>
          <text x="1046" y="244" text-anchor="middle" class="ov-organ-main" fill="#174f30">Leaf</text>
          <!-- C3 Leaf entry pill -->
          <line x1="998" y1="210" x2="964" y2="162" stroke="#287f4f" stroke-width="1.2" stroke-dasharray="3,2"/>
          <rect x="850" y="138" width="116" height="30" rx="15" fill="#ffffff" stroke="#287f4f" stroke-width="1.5" filter="url(#ovShadow)"/>
          <text x="908" y="157" text-anchor="middle" class="ov-pill-cta" fill="#1b613a">C3 Leaf →</text>
        </g>

        <!-- C4 Kranz Leaf entry pill -->
        <g class="ov-node ov-featured" data-scene="c4Leaf" tabindex="0" role="button" aria-label="Open C4 Plant Leaf Kranz Anatomy map">
          <line x1="984" y1="224" x2="906" y2="196" stroke="#2e7d6c" stroke-width="1.2" stroke-dasharray="3,2"/>
          <rect x="784" y="178" width="122" height="30" rx="15" fill="#ffffff" stroke="#2e7d6c" stroke-width="1.5" filter="url(#ovShadow)"/>
          <text x="845" y="197" text-anchor="middle" class="ov-pill-cta" fill="#1d5e50">C4 Leaf →</text>
        </g>

        <!-- CAM Leaf entry pill -->
        <g class="ov-node ov-featured" data-scene="camLeaf" tabindex="0" role="button" aria-label="Open CAM Plant Leaf Mesophyll Cell map">
          <line x1="972" y1="248" x2="886" y2="233" stroke="#7a6699" stroke-width="1.2" stroke-dasharray="3,2"/>
          <rect x="758" y="218" width="128" height="30" rx="15" fill="#ffffff" stroke="#7a6699" stroke-width="1.5" filter="url(#ovShadow)"/>
          <text x="822" y="237" text-anchor="middle" class="ov-pill-cta" fill="#544270">CAM Leaf →</text>
        </g>

        <g class="ov-node ov-featured" data-micro="rootNodule" role="button" aria-label="Explore nitrogen fixation by rhizobia in legume root nodules">
          <path d="M863 574 L897 550" fill="none" stroke="#a76458" stroke-dasharray="3 2" stroke-width="1.3"/>
          <g fill="#f2b5a5" stroke="#ab6051"><circle cx="898" cy="550" r="5"/><circle cx="908" cy="546" r="4"/><circle cx="905" cy="555" r="3.5"/></g>
          <rect x="748" y="565" width="136" height="30" rx="15" fill="white" stroke="#b97260" stroke-width="1.5" filter="url(#ovShadow)"/>
          <text x="816" y="584" text-anchor="middle" class="ov-pill-cta" fill="#884636">Root nodules →</text>
          <text x="816" y="557" text-anchor="middle" class="ov-flow-lbl" fill="#884636">Rhizobia</text>
        </g>
        <!-- Clickable Oilseed / Root (FEATURED: clicks directly into Germinating Oilseed Cell map) -->
        <g class="ov-node ov-featured" data-scene="plantSeed" tabindex="0" role="button" aria-label="Open Plant Germinating Oilseed Cell intracellular map">
          <ellipse cx="952" cy="492" rx="40" ry="20" fill="#f7ebd2" stroke="#b57f2e" stroke-width="2" filter="url(#ovShadow)"/>
          <path d="M922,492 Q952,482 982,492" fill="none" stroke="#b57f2e" stroke-width="1" opacity="0.65"/>
          <text x="952" y="496" text-anchor="middle" class="ov-organ-xs" fill="#6f4d18">Seed / Root</text>
          <line x1="990" y1="496" x2="1030" y2="528" stroke="#b57f2e" stroke-width="1.2" stroke-dasharray="3,2"/>
          <rect x="1024" y="518" width="124" height="30" rx="15" fill="#ffffff" stroke="#b57f2e" stroke-width="1.5" filter="url(#ovShadow)"/>
          <text x="1086" y="537" text-anchor="middle" class="ov-pill-cta" fill="#7d5314">Oilseed Cell →</text>
        </g>
        </g>
      </svg>

      <button class="ov-root-link" type="button" data-micro="rootNodule">Rhizobia in root nodules →</button>
      <div class="ov-human-controls">
        <label>State<select id="ovHumanState">${Object.entries(humanStates).map(([key,state])=>`<option value="${key}">${state.name}</option>`).join("")}</select></label>
        <label>Show<select id="ovSignal">
          <option value="auto">Hormones by state</option>
          <option value="fuel">Fuel flows</option>
          ${Object.entries(endocrineSignals).filter(([key])=>key!=="lowInsulin" && key!=="insulinResistance").map(([key,signal])=>`<option value="${key}">${signal.name}</option>`).join("")}
        </select></label>
      </div>
      <section id="ovSignalSummary" class="ov-signal-summary" aria-label="Selected human signal or fuel flow"></section>
      <div class="ov-toggle ov-toggle-plant" role="group" aria-label="Plant illumination state">
        <button type="button" data-pstate="light" aria-pressed="true">Light</button>
        <button type="button" data-pstate="dark" aria-pressed="false">Dark</button>
      </div>

      <!-- Floating Organ Profile Card -->
      <aside id="ovOrganCard" class="ov-card" hidden>
        <div class="ov-card-head">
          <div>
            <div class="kicker" id="ovCardKicker"></div>
            <h2 id="ovCardTitle"></h2>
          </div>
          <button type="button" id="ovCardClose" class="popup-close" aria-label="Close details">×</button>
        </div>
        <div id="ovCardBody" class="ov-card-body"></div>
      </aside>
    </div>
  </div>`;
}

function renderOverviewFlows() {
  const hLayer = document.querySelector("#ovHumanFlows");
  const pLayer = document.querySelector("#ovPlantFlows");
  if (!hLayer || !pLayer) return;

  if (overviewState.human === "fed") {
    hLayer.innerHTML = `
      <!-- Liver -> Brain: Glucose -->
      <path d="M220,266 Q204,218 220,173" fill="none" stroke="#328477" stroke-width="2.1" marker-end="url(#ovArrTeal)"/>
      <text x="274" y="156" class="ov-flow-lbl" fill="#1f695d">Glucose</text>

      <!-- Liver -> Muscle: Glucose (GLUT4) -->
      <path d="M258,284 Q300,278 342,286" fill="none" stroke="#328477" stroke-width="2.1" marker-end="url(#ovArrTeal)"/>
      <text x="302" y="268" text-anchor="middle" class="ov-flow-lbl" fill="#1f695d">Glucose</text>

      <!-- Liver -> Adipose: VLDL -->
      <path d="M196,320 Q184,350 194,378" fill="none" stroke="#c6782b" stroke-width="2.1" marker-end="url(#ovArrAmber)"/>
      <text x="164" y="362" text-anchor="end" class="ov-flow-lbl" fill="#945519">VLDL</text>

      <!-- Liver -> Kidney: Urea & Urate -->
      <path d="M234,314 Q264,344 266,368" fill="none" stroke="#7a66ab" stroke-width="1.7" stroke-dasharray="4,3" marker-end="url(#ovArrPurple)"/>
      <text x="298" y="394" class="ov-flow-sub" fill="#5b488c">Urea · Urate</text>
    `;
  } else {
    const state = overviewState.human;
    const ketones = state === "prolonged" || state === "deficiency";
    const working = state === "exercise";
    hLayer.innerHTML = `
      <!-- Liver -> Brain: Glucose + Ketones -->
      <path d="M220,266 Q204,218 220,173" fill="none" stroke="#c6782b" stroke-width="2.3" marker-end="url(#ovArrAmber)"/>
      <text x="274" y="150" class="ov-flow-lbl" fill="#945519">Glucose</text>
      ${state==="prolonged" ? '<text x="274" y="166" class="ov-flow-sub" fill="#a8682a">+ Ketone bodies</text>' : ''}

      <!-- Adipose -> Liver: FFA & Glycerol -->
      <path d="M194,378 Q182,348 196,320" fill="none" stroke="#c6782b" stroke-width="2.4" marker-end="url(#ovArrAmber)"/>
      <text x="166" y="352" text-anchor="end" class="ov-flow-lbl" fill="#945519">FFA</text>
      <text x="166" y="367" text-anchor="end" class="ov-flow-sub" fill="#a8682a">+ Glycerol</text>

      <!-- Muscle -> Liver: Lactate & Alanine -->
      <path d="M342,296 Q300,306 258,294" fill="none" stroke="#4b72a6" stroke-width="2.3" marker-end="url(#ovArrBlue)"/>
      <text x="348" y="330" class="ov-flow-lbl" fill="#2e5282">${working ? "Lactate ↑ · Ala" : "Lactate · Ala"}</text>
      <text x="348" y="344" class="ov-flow-sub" fill="#58779e">Cori / Glu–Ala</text>

      <!-- Liver -> Muscle: Ketones / Glucose -->
      <path d="M258,280 Q300,268 342,278" fill="none" stroke="#c6782b" stroke-width="1.9" stroke-dasharray="4,3" marker-end="url(#ovArrAmber)"/>
      <text x="302" y="262" text-anchor="middle" class="ov-flow-sub" fill="#945519">${ketones ? "Glucose · Ketones" : "Glucose"}</text>

      <!-- Liver -> Kidney: Urea -->
      <path d="M234,314 Q264,344 266,368" fill="none" stroke="#7a66ab" stroke-width="2.1" marker-end="url(#ovArrPurple)"/>
      <text x="298" y="394" class="ov-flow-lbl" fill="#5b488c">Urea</text>
    `;
  }

  renderOverviewSignals(hLayer);
  const ray1 = document.querySelector("#ovSunRay1");
  const ray2 = document.querySelector("#ovSunRay2");
  const halo = document.querySelector("#ovSunHalo");
  if (overviewState.plant === "light") {
    if (ray1) ray1.style.opacity = "0.9";
    if (ray2) ray2.style.opacity = "0.75";
    if (halo) halo.style.opacity = "1";
    pLayer.innerHTML = `
      <!-- Gas exchange above leaf -->
      <text x="1062" y="146" text-anchor="middle" class="ov-flow-lbl" fill="#1e663d">CO₂ in → O₂ out</text>
      <text x="1062" y="162" text-anchor="middle" class="ov-flow-sub" fill="#4f8262">Calvin cycle · Starch stored</text>

      <!-- Phloem Sucrose down -->
      <path d="M972,292 C976,356 976,412 968,468" fill="none" stroke="#348c58" stroke-width="2.6" marker-end="url(#ovArrGreen)"/>
      <text x="990" y="376" class="ov-flow-lbl" fill="#1e663d">Phloem · Sucrose ↓</text>
      <text x="990" y="392" class="ov-flow-sub" fill="#4f8262">Leaf → Roots &amp; seeds</text>

      <!-- Xylem H2O up -->
      <path d="M934,468 C930,412 930,356 936,294" fill="none" stroke="#4b72a6" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#ovArrBlue)"/>
      <text x="916" y="428" text-anchor="end" class="ov-flow-lbl" fill="#2e5282">Xylem · H₂O ↑</text>
      <text x="916" y="444" text-anchor="end" class="ov-flow-sub" fill="#58779e">Minerals &amp; NO₃⁻</text>
    `;
  } else {
    if (ray1) ray1.style.opacity = "0.12";
    if (ray2) ray2.style.opacity = "0.08";
    if (halo) halo.style.opacity = "0.25";
    pLayer.innerHTML = `
      <!-- Night gas exchange -->
      <text x="1062" y="146" text-anchor="middle" class="ov-flow-lbl" fill="#2e5282">O₂ in → CO₂ out</text>
      <text x="1062" y="162" text-anchor="middle" class="ov-flow-sub" fill="#58779e">Mitochondrial respiration</text>

      <!-- Night Starch -> Sucrose down -->
      <path d="M972,292 C976,356 976,412 968,468" fill="none" stroke="#c6782b" stroke-width="2.3" stroke-dasharray="5,3" marker-end="url(#ovArrAmber)"/>
      <text x="990" y="376" class="ov-flow-lbl" fill="#945519">Starch → Sucrose ↓</text>
      <text x="990" y="392" class="ov-flow-sub" fill="#a8682a">Nocturnal mobilization</text>

      <!-- Germinating Seed TAG -> Sucrose up -->
      <path d="M934,468 C930,412 930,356 936,294" fill="none" stroke="#c6782b" stroke-width="2.1" marker-end="url(#ovArrAmber)"/>
      <text x="916" y="428" text-anchor="end" class="ov-flow-lbl" fill="#945519">TAG → Sucrose ↑</text>
      <text x="916" y="444" text-anchor="end" class="ov-flow-sub" fill="#a8682a">Glyoxylate cycle</text>
    `;
  }
}

const compactOverviewTour=window.matchMedia("(max-width: 960px)");

function frameOverviewTour(active) {
  const stage=document.querySelector(".ov-stage");
  const region=active ? "tour" : compactOverviewTour.matches ? stage.dataset.section : "cycle";
  stage.dataset.frame=region;
  const boxes={tour:compactOverviewTour.matches ? "26 67 448 462" : "22 18 456 615",human:"22 18 456 615",plant:"721 18 456 615",microbes:"431 291 338 342",cycle:"-50 0 1300 650"};
  document.querySelector("#overviewSvg").setAttribute("viewBox",boxes[region]);
  // Off-screen SVG controls must also be skipped when navigating with Tab.
  const svg=stage.querySelector("#overviewSvg");
  const titles={human:"Human metabolism",plant:"Plant metabolism",microbes:"Microbial metabolism",cycle:"Human, plant and microbial metabolism in the biosphere",tour:"Transport between human organs"};
  svg.setAttribute("aria-label",titles[region]);
  for(const node of stage.querySelectorAll(".ov-node")){
    const section=node.closest(".ov-microbes")?"microbes":node.closest(".ov-plant")?"plant":"human";
    const hidden=region!=="cycle" && section!==(region==="tour"?"human":region);
    node.setAttribute("tabindex",hidden ? "-1":"0");
    node.setAttribute("aria-hidden",String(hidden));
  }
}

function renderOverviewSignals(fuelLayer) {
  const layer = document.querySelector("#ovSignalFlows");
  const summary = document.querySelector("#ovSignalSummary");
  if (!layer || !summary) return;
  const step=currentGuidedStep();
  const touring=Boolean(step?.routes);
  document.querySelector(".ov-stage")?.classList.toggle("tour-route",touring);
  frameOverviewTour(touring);
  const controls=document.querySelector(".ov-human-controls");
  if(controls) controls.hidden=touring;
  summary.hidden=touring;
  if(touring) {
    fuelLayer.style.display="none";
    layer.innerHTML=guidedOverviewPaths(step);
    document.querySelector("#overviewSvg")?.setCurrentTime?.(0);
    return;
  }
  const state = humanStates[overviewState.human];
  const automatic = overviewState.signal === "auto";
  const signal = endocrineSignals[automatic ? state.signal : overviewState.signal];
  fuelLayer.style.display = signal ? "none" : "";
  layer.innerHTML = signal ? overviewSignalPaths(signal) : "";
  const maps = automatic || !signal ? {liver:overviewState.human, muscle:state.muscle} : signal.maps || {};
  const showMotion = signal && !signal.reduced && !reduceMotion;
  const routes = signal
    ? `<span>${signal.source} <span aria-label="through the bloodstream">→</span> ${signal.targets}</span>`
    : `<span>${state.name} · Selected fuel exchanges</span>`;
  summary.style.setProperty("--signal", signal?.color || "#3e637a");
  summary.innerHTML = `
    <div class="ov-signal-head"><strong>${signal?.name || "Fuel flows"}</strong>
      ${signal ? `<button type="button" id="ovMechanism">Mechanism</button>` : ""}
      ${showMotion ? `<button type="button" id="ovSignalPause">${overviewState.paused ? "Play" : "Pause"}</button>` : ""}
    </div>
    <div class="ov-signal-route">${routes}</div>
    <p>${automatic && !signal?.endpoints && !signal?.reduced ? state.text : signal?.text || state.text}</p>
    <div class="ov-signal-links">${Object.entries(maps).map(([scene,id])=>
      `<button type="button" data-signal-map="${scene}" data-overlay="${id}">${scene === "liver" ? "Liver" : "Muscle"} response →</button>`
    ).join("")}</div>`;
  summary.querySelector("#ovMechanism")?.addEventListener("click",()=>showSignalCard(automatic ? state.signal : overviewState.signal));
  summary.querySelector("#ovSignalPause")?.addEventListener("click", () => {
    overviewState.paused = !overviewState.paused;
    renderOverviewSignals(fuelLayer);
    summary.querySelector("#ovSignalPause")?.focus();
  });
  summary.querySelectorAll("[data-signal-map]").forEach(button => button.addEventListener("click", () => {
    showOverviewOrgan(null);
    activateScene(button.dataset.signalMap);
    setHormone(button.dataset.overlay);
    hormonePanel.open = true;
    revealSignal();
  }));
}

function overviewSignalPaths(signal, {repeat="indefinite",paused=overviewState.paused,sequential=false}={}) {
  const {color, paths, reduced, adrenal, hypothalamus, endpoints} = signal;
  const animate = !reduced && !reduceMotion && !paused;
  return `<defs><marker id="ovSignalArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M1,1 9,5 1,9z" fill="${color}"/>
    </marker></defs>
    ${paths.map((path, index) => {
      const duration=sequential ? 1.85 : 2.15+index*.48;
      const begin=sequential ? index*duration : -index*.68;
      return `
      <path d="${path}" fill="none" stroke="white" stroke-width="5" opacity=".82"/>
      <path d="${path}" fill="none" stroke="${color}" stroke-width="2"
        ${reduced ? 'stroke-dasharray="4 5" opacity=".62"' : ''} marker-end="url(#ovSignalArrow)"/>
      ${animate ? `<circle r="3.3" opacity="0" fill="${color}" stroke="white" stroke-width="1.2">
        <animateMotion path="${path}" dur="${duration}s" begin="${begin}s" repeatCount="${repeat}"/>
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="${duration}s"
          begin="${begin}s" repeatCount="${repeat}"/>
      </circle>` : ""}
    `; }).join("")}
    ${endpoints?.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="white" stroke="${color}" stroke-width="1.8" stroke-dasharray="2 2"/>`).join("") || ""}
    ${adrenal ? `<path d="M259,367 Q267,350 281,364 Q270,361 259,367Z" fill="${color}"/>
      <text x="288" y="366" class="ov-flow-sub" fill="${color}">Adrenal</text>` : ""}
    ${hypothalamus ? `<text x="200" y="116" text-anchor="middle" class="ov-flow-sub" fill="${color}">Hypothalamus</text>
      <path d="M211,119 Q212,140 209,157" fill="none" stroke="${color}" stroke-dasharray="2 2"/>` : ""}`;
}

function showOverviewOrgan(id) {
  const card = document.querySelector("#ovOrganCard");
  if (!id || !OVERVIEW_ORGANS[id]) {
    overviewState.organ = null;
    if (card) card.hidden = true;
    return;
  }
  overviewState.organ = id;
  card.scrollTop=0;
  const o = OVERVIEW_ORGANS[id];
  document.querySelector("#ovCardKicker").textContent = `${o.organism} · Organ Profile`;
  document.querySelector("#ovCardTitle").textContent = o.name;
  const isPlant = o.organism === "Plant";
  document.querySelector("#ovCardBody").innerHTML = `
    <p class="ov-card-role">${o.role}</p>
    <div class="ov-card-block"><b>${isPlant ? "Light" : "Fed"}</b> ${o.fed}</div>
    <div class="ov-card-block"><b>${isPlant ? "Dark" : "Fasting"}</b> ${o.fasting}</div>
    <dl class="facts" style="margin:10px 0 4px"><dt>Key proteins</dt><dd>${o.enzymes}</dd></dl>
  `;
  card.style.borderTop = `3px solid ${o.color}`;
  card.hidden = false;
}

function initOverviewLayer() {
  const host = document.querySelector("#overviewLayer");
  if (!host) return;
  host.innerHTML = buildOverviewHTML();
  renderOverviewFlows();
  compactOverviewTour.addEventListener?.("change",()=>frameOverviewTour(Boolean(currentGuidedStep()?.routes)));

  host.querySelectorAll("[data-region]").forEach(tab=>tab.addEventListener("click",()=>{
    showOverviewOrgan(null);
    host.querySelector(".ov-stage").dataset.section=tab.dataset.region;
    host.querySelectorAll("[data-region]").forEach(other=>other.setAttribute("aria-pressed",String(other===tab)));
    frameOverviewTour(false);
    host.scrollTop=0;
  }));
  host.querySelector("#ovHumanState").addEventListener("change", event => {
    showOverviewOrgan(null);
    overviewState.human = event.currentTarget.value;
    if(overviewState.signal!=="fuel"){
      overviewState.signal="auto";
      host.querySelector("#ovSignal").value="auto";
    }
    renderOverviewFlows();
  });
  host.querySelector("#ovSignal").addEventListener("change", event => {
    showOverviewOrgan(null);
    overviewState.signal = event.currentTarget.value;
    renderOverviewFlows();
  });
  host.querySelectorAll("[data-pstate]").forEach(btn => {
    btn.addEventListener("click", () => {
      overviewState.plant = btn.dataset.pstate;
      host.querySelectorAll("[data-pstate]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.pstate === overviewState.plant)));
      renderOverviewFlows();
    });
  });
  host.querySelectorAll(".ov-node[data-scene]").forEach(el => {
    const go = () => { showOverviewOrgan(null); activateScene(el.dataset.scene); };
    el.addEventListener("click", go);
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });
  host.querySelectorAll(".ov-node[data-organ]").forEach(el => {
    const open = () => showOverviewOrgan(el.dataset.organ);
    el.addEventListener("click", open);
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
  document.querySelector("#ovCardClose")?.addEventListener("click", () => showOverviewOrgan(null));
}

// Plant pathway additions scoped to Lehninger Principles of Biochemistry, 6th ed.
const plantTextbook = {
  respiration: "§§16.1–16.2 and 19.1–19.2",
  glyoxysome: "§16.4, §17.2 and §20.5, Figs. 20–32 and 20–33",
  light: "§19.8, Figs. 19–56 to 19–58",
  calvin: "§20.1, Figs. 20–9 to 20–12",
  c4: "§20.2, Fig. 20–23",
  cam: "§20.2, pp. 818–819",
  starch: "§§20.3 and 20.5, pp. 818–821 and 825–826",
  carbon: "Chapter 14 and §20.5, pp. 825–826",
  nitrate: "§§22.1–22.2, Fig. 22–2 and Eqs. 22–1 and 22–2",
  lipids: "§21.1, Figs. 21–3 to 21–8",
  nucleotides: "§§20.5 and 22.4"
};

function addPlantNodes(nodes, location, group, rows) {
  for (const [id, name, x, y, moleculeId, label, info] of rows) {
    if (Object.hasOwn(nodes,id)) throw new Error("Duplicate plant metabolite: "+id);
    nodes[id]={name, position:[x,y,0], location, group, ...(label ? {label} : {}), ...(info ? {info} : {})};
    if (moleculeId) nodes[id].molecule=moleculeId;
  }
}

function addPlantSteps(nodes, reactions, pathway, where, section, rows) {
  for (const [from,to,code,name,eq,options] of rows) {
    if (!nodes[from] || !nodes[to]) throw new Error("Invalid plant reaction: "+code);
    reactions.push({from,to,code,name,eq,where,pathway,group:nodes[from].group,
      mode:"amph",textbook:plantTextbook[section],...options});
  }
}

function removePlantSteps(reactions, ...codes) {
  for (const code of codes) {
    const i=reactions.findIndex(r=>r.code===code);
    if (i<0) throw new Error("Plant reaction not found: "+code);
    reactions.splice(i,1);
  }
}

function expandC3Leaf(n,r,compartment) {
  const {stroma,thylMem,cyt,mitoM,mitoImm,perox}=compartment;
  const add=(place,group,rows)=>addPlantNodes(n,place,group,rows);
  const steps=(pathway,place,section,rows)=>addPlantSteps(n,r,pathway,place,section,rows);
  const rx=code=>r.find(step=>step.code===code);
  const calvin="Calvin–Benson cycle", light="Thylakoid light reactions", respiration="Plant mitochondrial respiration";

  add(stroma,"carb",[["xu5pS_leaf","D-Xylulose 5-phosphate",10.6,11.3,"xu5p","Xylulose 5-P"]]);
  n.r5pS.label="Ribose 5-P";
  Object.assign(rx("TKT·s1"),{input:"gapS",output:"xu5pS_leaf"});
  Object.assign(rx("TKT·s2"),{input:"gapS",output:"xu5pS_leaf"});
  rx("FBA·s2").input="dhapS";
  rx("Rubisco (O₂)").output="pg3S";
  removePlantSteps(r,"RPI / RPE");
  steps(calvin,stroma,"calvin",[
    ["r5pS","ru5pS","RPI·s","Ribose-5-phosphate isomerase","Ribose 5-P ⇌ ribulose 5-P",{rev:true}],
    ["xu5pS_leaf","ru5pS","RPE·s","Ribulose-5-phosphate epimerase","Xylulose 5-P ⇌ ribulose 5-P",{rev:true,bend:.8}]
  ]);

  add(stroma,"energy",[["fdS_leaf","Reduced ferredoxin",11.55,2.86,null,"Ferredoxin (red.)","This iron–sulfur protein accepts an electron from photosystem I and can pass it to ferredoxin–NADP⁺ reductase or back into cyclic electron flow."]]);
  Object.assign(rx("PSI / FNR"),{to:"fdS_leaf",code:"PSI",name:"Photosystem I",
    eq:"PC(Cu⁺) + Fdₒₓ + hν → PC(Cu²⁺) + Fdᵣₑ𝒹",multi:false,
    cofactor:"P700 chlorophyll a and iron–sulfur clusters",
    note:"Photoexcited PSI transfers electrons from luminal plastocyanin to stromal ferredoxin.",textbook:plantTextbook.light});
  n.pcL.position=[8.52,.45,0];
  n.hGradL.position=[12.0,-.22,0];
  n.nadphS.position=[14.1,4.5,0];
  n.atpS.position=[18.20,2.30,0];
  n.fbpS.position=[10.72,5.25,0];
  steps(light,stroma,"light",[
    ["fdS_leaf","nadphS","FNR","Ferredoxin–NADP⁺ reductase","2 reduced Fd + NADP⁺ + H⁺ → 2 oxidized Fd + NADPH",
      {electron:true,mode:"ana",cofactor:"FAD",crossType:"redox"}]
  ]);
  steps("Thylakoid cyclic electron flow",thylMem,"light",[
    ["fdS_leaf","pqh2","Cyclic e⁻ return","Cyclic electron flow to plastoquinone",
      "2 reduced Fd + PQ + 2 H⁺(stroma) → 2 oxidized Fd + PQH₂",
      {electron:true,multi:true,bend:-1.0,note:"Reduced ferredoxin returns electrons to the plastoquinone–cytochrome b₆f chain. The resulting proton gradient supports ATP synthesis without net NADPH or O₂ production."}]
  ]);

  add(cyt,"carb",[
    ["glcC_leaf","D-Glucose", -8.8,11.3,"glc","Glucose (cytosol)"],
    ["bpgC_leaf","1,3-Bisphosphoglycerate",-8.2,2.3,"bpg","1,3-BPG"],
    ["pg2C_leaf","2-Phosphoglycerate",-10.6,-1.7,"pg2","2-PG"],
    ["pepC_leaf","Phosphoenolpyruvate",-6.8,-2.7,"pep","PEP"]
  ]);
  add(stroma,"carb",[["sugarSt_leaf","Soluble sugars from starch",16.6,3.5,null,"Starch-derived sugars","This pool represents soluble products of starch breakdown that can supply carbon to the cytosol at night."]]);
  n.pg3C.position=[-11.8,1.0,0];
  n.pyrC_p.position=[-6.3,-5.3,0];
  const cFbp=rx("cFBPase / PFP");
  Object.assign(cFbp,{name:"Cytosolic fructose-1,6-bisphosphatase",code:"cFBPase",
    eq:"Fructose 1,6-BP + H₂O → fructose 6-P + Pᵢ",bend:.35});
  removePlantSteps(r,"cGAPDH / cPGK","cPGM / PK");
  steps("Night starch mobilization",stroma,"starch",[
    ["starch","sugarSt_leaf","Starch hydrolysis","Amylolytic starch mobilization",
      "Starch + H₂O → soluble sugars",{multi:true,mode:"cat",
      note:"Hydrolytic mobilization is shown as a net step. At night, reserve carbohydrate supplies cytosolic glycolysis and sucrose synthesis."}],
    ["sugarSt_leaf","glcC_leaf","Starch carbon export","Export and conversion of starch-derived sugars",
      "Starch-derived sugars (plastid) → glucose equivalents (cytosol)",{transport:true,multi:true,mode:"cat",
      where:"Chloroplast envelope and cytosol",bend:1.65}]
  ]);
  steps("Cytosolic glycolysis",cyt,"carbon",[
    ["glcC_leaf","g6pC","cHK","Hexokinase","Glucose + ATP → glucose 6-P + ADP",{mode:"cat",cofactor:"Mg²⁺"}],
    ["f6pC","fbpC","PFP","Pyrophosphate-dependent phosphofructokinase",
      "Fructose 6-P + PPᵢ ⇌ fructose 1,6-BP + Pᵢ",{rev:true,bend:.36,cofactor:"Mg²⁺"}],
    ["gapC","bpgC_leaf","cGAPDH","Cytosolic glyceraldehyde-3-phosphate dehydrogenase",
      "GAP + Pᵢ + NAD⁺ ⇌ 1,3-BPG + NADH + H⁺",{rev:true,crossType:"redox"}],
    ["bpgC_leaf","pg3C","cPGK","Cytosolic phosphoglycerate kinase",
      "1,3-BPG + ADP ⇌ 3-PG + ATP",{rev:true,cofactor:"Mg²⁺"}],
    ["pg3C","pg2C_leaf","cPGAM","Phosphoglycerate mutase","3-PG ⇌ 2-PG",{rev:true}],
    ["pg2C_leaf","pepC_leaf","cENO","Enolase","2-PG ⇌ PEP + H₂O",{rev:true,cofactor:"Mg²⁺"}],
    ["pepC_leaf","pyrC_p","cPK","Pyruvate kinase","PEP + ADP → pyruvate + ATP",{mode:"cat",cofactor:"Mg²⁺ and K⁺"}]
  ]);
  steps("Chloroplast triose-phosphate shuttle", "Chloroplast envelope", "calvin", [
    ["pg3C","pg3S","3-PG / Triose-P shuttle","Triose-phosphate translocator",
      "3-PG (cytosol) + triose-P (stroma) ⇌ 3-PG (stroma) + triose-P (cytosol)",
      {input:"dhapS",output:"dhapC",transport:true,rev:true,bend:-.8,crossType:"energy",
        note:"Coupled to stromal and cytosolic PGK and GAPDH, the exchange transfers reducing equivalents and ATP equivalents without directly exporting chloroplast NADPH or ATP."}]
  ]);

  add(cyt,"carb",[
    ["pglC_leaf","6-Phosphogluconolactone",-18.2,8.9,"pgl","6-P-gluconolactone"],
    ["pg6C_leaf","6-Phosphogluconate",-22.3,6.4,"pg6"],
    ["ru5pC_leaf","D-Ribulose 5-phosphate",-20.6,3.7,"ru5p","Ribulose 5-P (cytosol)"],
    ["r5pC_leaf","D-Ribose 5-phosphate",-18.5,1.3,"r5p","Ribose 5-P (cytosol)"]
  ]);
  add(cyt,"energy",[["nadphC_leaf","NADPH",-19.3,5.9,"nadph","NADPH (cytosol)"]]);
  add(cyt,"nuc",[["prppC_leaf","5-Phosphoribosyl 1-pyrophosphate",-19.3,-1.0,"prpp","PRPP"]]);
  const ppp="Oxidative pentose phosphate pathway";
  steps(ppp,cyt,"carbon",[
    ["g6pC","pglC_leaf","cG6PD","Glucose-6-phosphate dehydrogenase",
      "Glucose 6-P + NADP⁺ → 6-phosphogluconolactone + NADPH + H⁺",{mode:"cat",output:"nadphC_leaf",crossType:"redox"}],
    ["pglC_leaf","pg6C_leaf","cPGL","6-Phosphogluconolactonase",
      "6-Phosphogluconolactone + H₂O → 6-phosphogluconate",{mode:"cat"}],
    ["pg6C_leaf","ru5pC_leaf","c6PGDH","6-Phosphogluconate dehydrogenase",
      "6-Phosphogluconate + NADP⁺ → ribulose 5-P + CO₂ + NADPH",{mode:"cat",output:"nadphC_leaf",crossType:"redox"}],
    ["ru5pC_leaf","r5pC_leaf","cRPI","Ribose-5-phosphate isomerase","Ribulose 5-P ⇌ ribose 5-P",{rev:true}],
    ["r5pC_leaf","prppC_leaf","PRPP synthetase","Ribose-phosphate pyrophosphokinase",
      "Ribose 5-P + ATP → PRPP + AMP",{mode:"ana",group:"nuc",crossType:"carbon",textbook:plantTextbook.nucleotides,
      note:"PRPP connects the pentose phosphate pathway to nucleotide biosynthesis."}]
  ]);

  add(cyt,"amino",[
    ["nitrateC_leaf","Nitrate",24.0,15.35,"nitrate","Nitrate (cytosol)"],
    ["nitriteC_leaf","Nitrite",28.0,14.35,"nitrite","Nitrite (cytosol)"]
  ]);
  add(stroma,"amino",[
    ["nitriteS_leaf","Nitrite",28.0,11.2,"nitrite","Nitrite (stroma)"],
    ["nh4S_leaf","Ammonium",24.6,10.1,"nh4","NH₄⁺ (stroma)"],
    ["glnS_leaf","L-Glutamine",28.0,7.7,"gln","Glutamine (stroma)"],
    ["gluS_leaf","L-Glutamate",23.8,6.8,"glu","Glutamate (stroma)"],
    ["akgS_leaf","2-Oxoglutarate",22.6,3.8,"akg","2-Oxoglutarate (stroma)"]
  ]);
  const nitrogen="Nitrogen assimilation";
  steps(nitrogen,cyt,"nitrate",[
    ["nitrateC_leaf","nitriteC_leaf","NR","Nitrate reductase","NO₃⁻ + NADH + H⁺ → NO₂⁻ + NAD⁺ + H₂O",
      {mode:"ana",cofactor:"FAD, heme b and molybdenum cofactor"}],
    ["nitriteC_leaf","nitriteS_leaf","Nitrite import","Nitrite entry into the chloroplast",
      "Nitrite (cytosol) → nitrite (stroma)",{where:"Chloroplast envelope",transport:true}]
  ]);
  steps(nitrogen,stroma,"nitrate",[
    ["nitriteS_leaf","nh4S_leaf","NiR","Ferredoxin-dependent nitrite reductase",
      "NO₂⁻ + 6 reduced Fd + 8 H⁺ → NH₄⁺ + 6 oxidized Fd + 2 H₂O",
      {links:["fdS_leaf"],mode:"ana",crossType:"redox",cofactor:"Siroheme and [4Fe–4S] cluster"}],
    ["nh4M","nh4S_leaf","Photorespiratory N recovery","Transfer of photorespiratory ammonia equivalents",
      "Ammonia equivalents (mitochondrion) → NH₄⁺ (chloroplast stroma)",
      {where:"Mitochondrion to chloroplast",transport:true,multi:true,crossType:"nitrogen"}],
    ["akgM","akgS_leaf","2-Oxoglutarate supply","Transfer of the nitrogen-assimilation carbon skeleton",
      "2-Oxoglutarate (matrix pool) → 2-oxoglutarate (stroma)",
      {where:"Mitochondrion, cytosol and chloroplast",transport:true,multi:true,crossType:"carbon"}],
    ["gluS_leaf","glnS_leaf","GS2","Chloroplast glutamine synthetase",
      "L-Glutamate + NH₄⁺ + ATP → L-glutamine + ADP + Pᵢ + H⁺",
      {input:"nh4S_leaf",links:["atpS"],mode:"ana",crossType:"nitrogen",bend:.38}],
    ["glnS_leaf","gluS_leaf","Fd-GOGAT","Ferredoxin-dependent glutamate synthase",
      "L-Glutamine + 2-oxoglutarate + 2 reduced Fd + 2 H⁺ → 2 L-glutamate + 2 oxidized Fd",
      {input:"akgS_leaf",links:["fdS_leaf"],mode:"ana",crossType:"nitrogen",bend:.38}]
  ]);
  add(perox,"amino",[
    ["gluP_leaf","L-Glutamate",-3.5,-5.6,"glu","Glutamate (perox.)"],
    ["akgP_leaf","2-Oxoglutarate",1.4,-9.25,"akg","2-Oxoglutarate (perox.)"]
  ]);
  n.glycerateP.position=[-2.92,-3.96,0];
  n.glycolateP.position=[1.05,-4.53,0];
  n.h2o2P.position=[-.65,-5.48,0];
  n.glyP.position=[1.58,-8.13,0];
  n.serP.position=[-1.9,-8.65,0];
  const ggat=rx("GGAT / SGAT");
  Object.assign(ggat,{code:"GGAT",name:"Glutamate–glyoxylate aminotransferase",
    eq:"Glyoxylate + L-glutamate ⇌ glycine + 2-oxoglutarate",input:"gluP_leaf",output:"akgP_leaf",rev:true});
  Object.assign(rx("SGAT"),{input:"glyoxP",output:"glyP",rev:true,
    eq:"L-Serine + glyoxylate ⇌ hydroxypyruvate + glycine"});

  add(stroma,"lipid",[
    ["acoaS_leaf","Acetyl-CoA",31.6,9.6,"acoa","Acetyl-CoA (stroma)"],
    ["mcoaS_leaf","Malonyl-CoA",35.8,9.6,"mcoa","Malonyl-CoA"],
    ["macpS_leaf","Malonyl-ACP",35.7,6.9,null,null,"Three-carbon extender attached to the phosphopantetheine arm of ACP."],
    ["kacpS_leaf","3-Ketoacyl-ACP",35.8,4.5,null],
    ["hacpS_leaf","3-Hydroxyacyl-ACP",35.2,2.1,null],
    ["eacpS_leaf","trans-Δ²-Enoyl-ACP",31.2,1.8,null,"Enoyl-ACP"],
    ["aacpS_leaf","Acyl-ACP",31.2,4.5,null],
    ["palS_leaf","Palmitate",30.8,6.95,"pal"]
  ]);
  steps("Plastid fatty acid synthesis",stroma,"lipids",[
    ["acoaS_leaf","mcoaS_leaf","Plastid ACC","Acetyl-CoA carboxylase",
      "Acetyl-CoA + HCO₃⁻ + ATP → malonyl-CoA + ADP + Pᵢ",
      {links:["atpS"],mode:"ana",cofactor:"Biotin and Mg²⁺"}],
    ["mcoaS_leaf","macpS_leaf","MAT","Malonyl-CoA:ACP transacylase","Malonyl-CoA + ACP-SH → malonyl-ACP + CoA-SH",{mode:"ana"}],
    ["macpS_leaf","kacpS_leaf","KAS","β-Ketoacyl-ACP synthase",
      "Acyl-ACP + malonyl-ACP → 3-ketoacyl-ACP + CO₂ + ACP-SH",
      {input:"aacpS_leaf",mode:"ana",note:"The first condensation uses an acetyl primer. Each later round extends the acyl chain by two carbons."}],
    ["kacpS_leaf","hacpS_leaf","KAR","β-Ketoacyl-ACP reductase",
      "3-Ketoacyl-ACP + NADPH + H⁺ → 3-hydroxyacyl-ACP + NADP⁺",{links:["nadphS"],mode:"ana",crossType:"redox"}],
    ["hacpS_leaf","eacpS_leaf","HAD","β-Hydroxyacyl-ACP dehydratase","3-Hydroxyacyl-ACP → trans-Δ²-enoyl-ACP + H₂O",{mode:"ana"}],
    ["eacpS_leaf","aacpS_leaf","ENR","Enoyl-ACP reductase","trans-Δ²-Enoyl-ACP + NAD(P)H + H⁺ → acyl-ACP + NAD(P)⁺",
      {mode:"ana",crossType:"redox"}],
    ["aacpS_leaf","palS_leaf","Acyl-ACP TE","Acyl-ACP thioesterase","Palmitoyl-ACP + H₂O → palmitate + ACP-SH",
      {mode:"ana",note:"Palmitate is the textbook C16 endpoint. The acyl-ACP intermediate may instead re-enter elongation or feed lipid synthesis."}]
  ]);

  removePlantSteps(r,"PDH / CS","ACO / IDH","TCA (lower)","mMDH");
  add(mitoM,"core",[
    ["acoaM_leaf","Acetyl-CoA",15.05,-4.82,"acoa","Acetyl-CoA (matrix)"],
    ["isoM_leaf","Isocitrate",22.4,-4.84,"iso"],
    ["scoaM_leaf","Succinyl-CoA",25.5,-6.05,"scoa"],
    ["succM_leaf","Succinate",23.8,-8.0,"succ"],
    ["fumM_leaf","Fumarate",19.1,-8.3,"fum"],
    ["oaaM_leaf","Oxaloacetate",15.2,-6.22,"oaa","Oxaloacetate (matrix)"]
  ]);
  n.pyrM.position=[10.88,-4.78,0];
  n.citM.position=[18.65,-4.86,0];
  n.akgM.position=[25.6,-4.86,0];
  n.malM.position=[15.1,-7.8,0];
  n.atpM_p.position=[26.8,-8.4,0];
  steps(respiration,mitoM,"respiration",[
    ["pyrM","acoaM_leaf","PDH·m","Pyruvate dehydrogenase",
      "Pyruvate + CoA-SH + NAD⁺ → acetyl-CoA + CO₂ + NADH",{output:"nadhM_p",cofactor:"TPP, lipoamide and FAD",mode:"cat"}],
    ["oaaM_leaf","citM","CS·m","Citrate synthase","Oxaloacetate + acetyl-CoA + H₂O → citrate + CoA-SH",
      {input:"acoaM_leaf",mode:"cat"}],
    ["citM","isoM_leaf","ACO·m","Aconitase","Citrate ⇌ cis-aconitate ⇌ isocitrate",{rev:true,cofactor:"[4Fe–4S] cluster"}],
    ["isoM_leaf","akgM","IDH·m","NAD-dependent isocitrate dehydrogenase",
      "Isocitrate + NAD⁺ → 2-oxoglutarate + CO₂ + NADH + H⁺",{links:["nadhM_p"],mode:"cat"}],
    ["akgM","scoaM_leaf","OGDH·m","2-Oxoglutarate dehydrogenase",
      "2-Oxoglutarate + CoA-SH + NAD⁺ → succinyl-CoA + CO₂ + NADH",{links:["nadhM_p"],mode:"cat",cofactor:"TPP, lipoamide and FAD"}],
    ["scoaM_leaf","succM_leaf","SCS·m","Succinyl-CoA synthetase",
      "Succinyl-CoA + ADP + Pᵢ ⇌ succinate + CoA-SH + ATP",{rev:true,crossType:"energy"}],
    ["succM_leaf","fumM_leaf","Complex II","Succinate dehydrogenase",
      "Succinate + Q ⇌ fumarate + QH₂",{where:mitoImm,output:"qh2_p",electron:true,cofactor:"FAD and iron–sulfur centers",rev:true,crossType:"redox"}],
    ["fumM_leaf","malM","FH·m","Fumarase","Fumarate + H₂O ⇌ L-malate",{rev:true}],
    ["malM","oaaM_leaf","mMDH","Mitochondrial malate dehydrogenase",
      "L-Malate + NAD⁺ ⇌ oxaloacetate + NADH + H⁺",{rev:true,output:"nadhM_p",crossType:"redox"}]
  ]);
}

function expandC4Leaf(n,r,compartment) {
  const {mCyt,mStr,bsCyt,bsStr}=compartment;
  const add=(place,group,rows)=>addPlantNodes(n,place,group,rows);
  const steps=(path,place,section,rows)=>addPlantSteps(n,r,path,place,section,rows);
  const rx=code=>r.find(step=>step.code===code);

  add(mCyt,"core",[
    ["mal_mcy_c4","L-Malate",-3.65,6.10,"mal","Malate (M cyt.)"],
    ["pyr_mcy_c4","Pyruvate",-3.65,0.20,"pyr","Pyruvate (M cyt.)"]
  ]);
  add(bsCyt,"core",[
    ["mal_bcy_c4","L-Malate",1.1,6.10,"mal","Malate (BS cyt.)"],
    ["pyr_bcy_c4","Pyruvate",1.1,.20,"pyr","Pyruvate (BS cyt.)"]
  ]);
  Object.assign(rx("Plasmodesmata (4C)"),{from:"mal_mcy_c4",to:"mal_bcy_c4",
    eq:"L-Malate (mesophyll cytosol) → L-malate (bundle-sheath cytosol)"});
  Object.assign(rx("Plasmodesmata (3C)"),{from:"pyr_bcy_c4",to:"pyr_mcy_c4",
    eq:"Pyruvate (bundle-sheath cytosol) → pyruvate (mesophyll cytosol)"});
  steps("C4 carbon pump","Chloroplast envelopes","c4",[
    ["mal_ms","mal_mcy_c4","Malate export (M)","Malate export from the mesophyll chloroplast",
      "L-Malate (mesophyll stroma) → L-malate (mesophyll cytosol)",{transport:true}],
    ["mal_bcy_c4","mal_bs","Malate import (BS)","Malate entry into the bundle-sheath chloroplast",
      "L-Malate (bundle-sheath cytosol) → L-malate (bundle-sheath stroma)",{transport:true}],
    ["pyr_bs","pyr_bcy_c4","Pyruvate export (BS)","Pyruvate export from the bundle-sheath chloroplast",
      "Pyruvate (bundle-sheath stroma) → pyruvate (bundle-sheath cytosol)",{transport:true}],
    ["pyr_mcy_c4","pyr_ms","Pyruvate import (M)","Pyruvate entry into the mesophyll chloroplast",
      "Pyruvate (mesophyll cytosol) → pyruvate (mesophyll stroma)",{transport:true}]
  ]);

  removePlantSteps(r,"PGK / GAPDH","FBA / sFBPase","SBPase / TKT",
    "cFBPase / UGPase","SPS / SPP");
  add(bsStr,"carb",[
    ["bpg_bs_c4","1,3-Bisphosphoglycerate",15.95,7.5,"bpg","1,3-BPG"],
    ["dhap_bs_c4","Dihydroxyacetone phosphate",17.9,3.0,"dhap","DHAP"],
    ["fbp_bs_c4","D-Fructose 1,6-bisphosphate",19.0,.8,"fbp","Fructose 1,6-BP"],
    ["e4p_bs_c4","D-Erythrose 4-phosphate",18.3,-3.0,"e4p","Erythrose 4-P"],
    ["sbp_bs_c4","D-Sedoheptulose 1,7-bisphosphate",22.0,-3.0,"sbp","Sedoheptulose 1,7-BP"],
    ["s7p_bs_c4","D-Sedoheptulose 7-phosphate",24.45,-.4,"s7p","Sedoheptulose 7-P"],
    ["r5p_bs_c4","D-Ribose 5-phosphate",22.3,3.1,"r5p","Ribose 5-P"],
    ["xu_bs_c4","D-Xylulose 5-phosphate",20.9,5.45,"xu5p","Xylulose 5-P"],
    ["g6p_bs_c4","D-Glucose 6-phosphate",23.5,5.6,"g6p","Glucose 6-P (stroma)"],
    ["g1p_bs_c4","α-D-Glucose 1-phosphate",26.6,5.05,"g1p","Glucose 1-P (stroma)"]
  ]);
  n.oaa_ms.position[0]=-9.65;
  n.mal_ms.position[0]=-6.1;
  n.pyr_ms.position[0]=-6.2;
  n.atp_ms.position=[-6.35,-2.83,0];
  n.mal_bs.position[0]=4.65;
  n.pyr_bs.position[0]=4.65;
  n.gap_bs.label="GAP (stroma)";
  n.gap_bs.position=[16.25,4.95,0];
  n.pg3_bs.position=[11.6,7.4,0];
  n.rubp_c4.position=[11.0,5.3,0];
  n.ru5p_bs.position=[16.9,-1.4,0];
  n.f6p_bs.position=[22.0,1.35,0];
  n.adpg_c4.position=[26.8,2.85,0];
  n.starch_c4.position=[26.65,.30,0];

  steps("Calvin–Benson cycle",bsStr,"calvin",[
    ["pg3_bs","bpg_bs_c4","PGK (BS)","Phosphoglycerate kinase",
      "3-Phosphoglycerate + ATP ⇌ 1,3-BPG + ADP",{links:["atp_bs"],rev:true,crossType:"energy"}],
    ["bpg_bs_c4","gap_bs","GAPDH (BS)","NADPH-dependent GAP dehydrogenase",
      "1,3-BPG + NADPH + H⁺ ⇌ GAP + NADP⁺ + Pᵢ",{links:["nadph_bs"],rev:true,crossType:"redox"}],
    ["gap_bs","dhap_bs_c4","TPI (BS)","Triose-phosphate isomerase","GAP ⇌ DHAP",{rev:true}],
    ["gap_bs","fbp_bs_c4","FBA (BS)","Fructose-bisphosphate aldolase",
      "GAP + DHAP ⇌ fructose 1,6-BP",{input:"dhap_bs_c4",rev:true}],
    ["fbp_bs_c4","f6p_bs","sFBPase (BS)","Stromal fructose-1,6-bisphosphatase",
      "Fructose 1,6-BP + H₂O → fructose 6-P + Pᵢ",{mode:"ana"}],
    ["f6p_bs","e4p_bs_c4","TKT1 (BS)","Transketolase · Erythrose branch",
      "Fructose 6-P + GAP ⇌ erythrose 4-P + xylulose 5-P",
      {input:"gap_bs",output:"xu_bs_c4",rev:true,cofactor:"TPP and Mg²⁺"}],
    ["e4p_bs_c4","sbp_bs_c4","Sedoheptulose aldolase (BS)","Sedoheptulose-bisphosphate-forming aldolase",
      "Erythrose 4-P + DHAP ⇌ sedoheptulose 1,7-BP",{input:"dhap_bs_c4",rev:true}],
    ["sbp_bs_c4","s7p_bs_c4","SBPase (BS)","Sedoheptulose-1,7-bisphosphatase",
      "Sedoheptulose 1,7-BP + H₂O → sedoheptulose 7-P + Pᵢ",{mode:"ana"}],
    ["s7p_bs_c4","r5p_bs_c4","TKT2 (BS)","Transketolase · Ribose branch",
      "Sedoheptulose 7-P + GAP ⇌ ribose 5-P + xylulose 5-P",
      {input:"gap_bs",output:"xu_bs_c4",rev:true,cofactor:"TPP and Mg²⁺"}],
    ["r5p_bs_c4","ru5p_bs","RPI (BS)","Ribose-5-phosphate isomerase","Ribose 5-P ⇌ ribulose 5-P",{rev:true}],
    ["xu_bs_c4","ru5p_bs","RPE (BS)","Ribulose-5-phosphate epimerase","Xylulose 5-P ⇌ ribulose 5-P",{rev:true,bend:-.65}]
  ]);

  Object.assign(rx("AGPase"),{from:"g1p_bs_c4",name:"ADP-glucose pyrophosphorylase",
    eq:"Glucose 1-P + ATP → ADP-glucose + PPᵢ",multi:false,steps:undefined});
  Object.assign(rx("TPT"),{from:"dhap_bs_c4",rev:true,
    eq:"DHAP (stroma) + Pᵢ (cytosol) ⇌ DHAP (cytosol) + Pᵢ (stroma)"});
  Object.assign(rx("SS / SBE"),{name:"Starch synthase and branching enzyme",multi:true,
    steps:["Starch synthase extends α(1→4)-linked glucan using ADP-glucose.","Branching enzyme forms α(1→6) branch points in amylopectin."]});
  steps("Starch & Sucrose",bsStr,"starch",[
    ["f6p_bs","g6p_bs_c4","PGI (BS stroma)","Phosphoglucose isomerase","Fructose 6-P ⇌ glucose 6-P",{rev:true}],
    ["g6p_bs_c4","g1p_bs_c4","PGM (BS stroma)","Phosphoglucomutase","Glucose 6-P ⇌ glucose 1-P",{rev:true}]
  ]);
  add(bsCyt,"carb",[
    ["f6p_c4_c","D-Fructose 6-phosphate",14.25,12.4,"f6p","Fructose 6-P (cytosol)"],
    ["g6p_c4_c","D-Glucose 6-phosphate",18.5,12.2,"g6p","Glucose 6-P (cytosol)"],
    ["g1p_c4_c","α-D-Glucose 1-phosphate",22.7,12.2,"g1p","Glucose 1-P (cytosol)"],
    ["suc6p_c4_c","Sucrose 6′-phosphate",26.5,10.05,"suc6p","Sucrose 6′-P"]
  ]);
  n.dhap_bsc.position=[10.0,11.8,0];
  n.udpg_c4.position=[26.5,12.3,0];
  n.suc_c4.position=[22.6,9.85,0];
  steps("Starch & Sucrose",bsCyt,"starch",[
    ["dhap_bsc","f6p_c4_c","Triose-P to hexose-P","Cytosolic TPI, aldolase and fructose-1,6-bisphosphatase",
      "2 Triose phosphates + H₂O → fructose 6-P + Pᵢ",{multi:true,mode:"ana",
      steps:["Triose-phosphate isomerase interconverts DHAP and GAP.","Aldolase joins DHAP and GAP to form fructose 1,6-BP.","Cytosolic FBPase hydrolyzes fructose 1,6-BP to fructose 6-P."]}],
    ["f6p_c4_c","g6p_c4_c","PGI (BS cytosol)","Phosphoglucose isomerase","Fructose 6-P ⇌ glucose 6-P",{rev:true}],
    ["g6p_c4_c","g1p_c4_c","PGM (BS cytosol)","Phosphoglucomutase","Glucose 6-P ⇌ glucose 1-P",{rev:true}],
    ["g1p_c4_c","udpg_c4","UGPase (BS)","UDP-glucose pyrophosphorylase","Glucose 1-P + UTP ⇌ UDP-glucose + PPᵢ",{rev:true}],
    ["udpg_c4","suc6p_c4_c","SPS (BS)","Sucrose-phosphate synthase",
      "UDP-glucose + fructose 6-P → sucrose 6′-P + UDP",{links:["f6p_c4_c"],mode:"ana"}],
    ["suc6p_c4_c","suc_c4","SPP (BS)","Sucrose-phosphate phosphatase","Sucrose 6′-P + H₂O → sucrose + Pᵢ",{mode:"ana"}]
  ]);
}

function expandOilseed(n,r,compartment) {
  const {glyox,cyt,mitoM}=compartment;
  const add=(place,group,rows)=>addPlantNodes(n,place,group,rows);
  const steps=(path,place,section,rows)=>addPlantSteps(n,r,path,place,section,rows);
  const rx=code=>r.find(step=>step.code===code);

  removePlantSteps(r,"MFP2","ENO / PGM","PGK / GAPDH","PGI / UGPase");
  add(glyox,"lipid",[
    ["hydroxy_s","L-3-Hydroxyacyl-CoA",1.95,6.7,"hacoa","3-Hydroxyacyl-CoA"],
    ["shortCoA_s","Shortened fatty acyl-CoA",-1.7,3.7,"acylShort","Acyl-CoA (Cₙ₋₂)"]
  ]);
  add(glyox,"energy",[["h2o_s","Water",-4.8,3.9,"h2o","H₂O"]]);
  n.kacoa_g.position=[5.2,9.5,0];
  n.acoa_g.position=[5.1,5.55,0];
  Object.assign(rx("ACX / CAT"),{code:"ACX",name:"Acyl-CoA oxidase",
    eq:"Acyl-CoA + O₂ → trans-Δ²-enoyl-CoA + H₂O₂",cofactor:"FAD",
    note:"In glyoxysomes electrons pass directly to oxygen. The H₂O₂ product is degraded by catalase."});
  Object.assign(rx("KAT2"),{output:"shortCoA_s"});
  steps("Glyoxysomal β-oxidation",glyox,"glyoxysome",[
    ["enoyl_g","hydroxy_s","Enoyl-CoA hydratase","Enoyl-CoA hydratase activity of the multifunctional protein",
      "trans-Δ²-Enoyl-CoA + H₂O ⇌ L-3-hydroxyacyl-CoA",{rev:true,mode:"cat"}],
    ["hydroxy_s","kacoa_g","3-Hydroxyacyl-CoA DH","Hydroxyacyl-CoA dehydrogenase activity of the multifunctional protein",
      "L-3-Hydroxyacyl-CoA + NAD⁺ ⇌ 3-ketoacyl-CoA + NADH + H⁺",{rev:true,mode:"cat",cofactor:"NAD⁺"}],
    ["shortCoA_s","acyl_g","β-Oxidation repeat","Shortened acyl-CoA re-enters the cycle",
      "Acyl-CoA (Cₙ₋₂) enters another β-oxidation round",{multi:true,mode:"cat",bend:-.43}],
    ["h2o2_g","h2o_s","CAT","Catalase","2 H₂O₂ → 2 H₂O + O₂",{cofactor:"Heme",mode:"cat",group:"energy"}]
  ]);

  add(cyt,"carb",[
    ["pg2_s","2-Phosphoglycerate",-3.65,-11.1,"pg2","2-PG"],
    ["bpg_s","1,3-Bisphosphoglycerate",-11.15,-10.9,"bpg","1,3-BPG"],
    ["g6p_s","D-Glucose 6-phosphate",-7.1,1.9,"g6p","Glucose 6-P"],
    ["g1p_s","α-D-Glucose 1-phosphate",-3.3,1.9,"g1p","Glucose 1-P"]
  ]);
  n.pep_s.position=[-.1,-10.7,0];
  n.pg3_s.position=[-7.25,-10.9,0];
  Object.assign(rx("mMDH"),{rev:true,mode:"amph",eq:"L-Malate + NAD⁺ ⇌ oxaloacetate + NADH + H⁺"});
  Object.assign(rx("Malate export"),{where:"Mitochondrial envelope",
    note:"Fig. 20–32 summarizes the net transfer of oxaloacetate equivalents. Here the transfer is represented through malate followed by cytosolic malate dehydrogenase."});
  steps("Gluconeogenesis",cyt,"carbon",[
    ["pep_s","pg2_s","Enolase (GNG)","Enolase","PEP + H₂O ⇌ 2-phosphoglycerate",{rev:true,mode:"ana",cofactor:"Mg²⁺"}],
    ["pg2_s","pg3_s","PGM (GNG)","Phosphoglycerate mutase","2-Phosphoglycerate ⇌ 3-phosphoglycerate",{rev:true,mode:"ana"}],
    ["pg3_s","bpg_s","PGK (GNG)","Phosphoglycerate kinase",
      "3-Phosphoglycerate + ATP ⇌ 1,3-BPG + ADP",{rev:true,mode:"ana",links:["atp_s"]}],
    ["bpg_s","gap_s","GAPDH (GNG)","Glyceraldehyde-3-phosphate dehydrogenase",
      "1,3-BPG + NADH + H⁺ ⇌ GAP + Pᵢ + NAD⁺",{rev:true,mode:"ana"}]
  ]);
  steps("Sucrose synthesis",cyt,"starch",[
    ["f6p_s","g6p_s","PGI (seed)","Phosphoglucose isomerase","Fructose 6-P ⇌ glucose 6-P",{rev:true}],
    ["g6p_s","g1p_s","PGM (seed)","Phosphoglucomutase","Glucose 6-P ⇌ glucose 1-P",{rev:true}],
    ["g1p_s","udpg_s","UGPase (seed)","UDP-glucose pyrophosphorylase",
      "Glucose 1-P + UTP ⇌ UDP-glucose + PPᵢ",{rev:true,mode:"ana",cofactor:"Mg²⁺"}]
  ]);

  add("Protein storage vacuole","amino",[
    ["protein_s","Seed storage proteins",-14.7,2.9,null,"Storage proteins","The seed draws on a mixture of reserve proteins. Proteolysis releases amino acids that supply carbon and nitrogen to the seedling."]
  ]);
  add(cyt,"amino",[
    ["asp_s","L-Aspartate",-10.8,1.0,"asp","Aspartate"]
  ]);
  steps("Storage protein mobilization",cyt,"carbon",[
    ["protein_s","asp_s","Storage proteolysis","Mobilization of storage proteins",
      "Storage proteins + H₂O → amino acids, including L-aspartate",{where:"Protein storage vacuole and cytosol",multi:true,mode:"cat"}],
    ["asp_s","oaa_c","AST (seed)","Aspartate aminotransferase",
      "L-Aspartate + 2-oxoglutarate ⇌ oxaloacetate + L-glutamate",{rev:true,cofactor:"PLP",crossType:"carbon",
      note:"Aspartate illustrates how a glucogenic amino acid from the seed protein reserve can feed gluconeogenesis."}]
  ]);
}

// Electron-flow arrows connect carriers. ATP synthesis branches from the gradient.
function expandPlantRespiratoryChain(nodes,reactions,q,atp,id,positions) {
  const ims="Mitochondrial intermembrane space", membrane="Inner mitochondrial membrane";
  const [c,o2,h2o,gradient]=positions;
  const cytc=id+"_cytc", oxygen=id+"_oxygen", water=id+"_water", pmf=id+"_pmf";
  addPlantNodes(nodes,ims,"energy",[
    [cytc,"Reduced cytochrome c",...c,null,"Cytochrome c (Fe²⁺)","The reduced heme protein carries one electron from Complex III to Complex IV along the intermembrane-space side of the inner membrane."],
    [pmf,"Proton-motive force",...gradient,null,"H⁺ gradient (IMS)","Electron transport builds an electrochemical gradient across the inner membrane. Proton return to the matrix through ATP synthase drives ATP production."]
  ]);
  addPlantNodes(nodes,"Mitochondrial matrix","energy",[
    [oxygen,"Dioxygen",...o2,"o2","O₂"],[water,"Water",...h2o,"h2o","H₂O"]
  ]);
  removePlantSteps(reactions,"III / IV / V");
  addPlantSteps(nodes,reactions,"Plant mitochondrial oxidative phosphorylation",membrane,"respiration",[
    [q,cytc,"Complex III","Ubiquinol–cytochrome c oxidoreductase",
      "QH₂ + 2 cyt c(Fe³⁺) + 2 H⁺(matrix) → Q + 2 cyt c(Fe²⁺) + 4 H⁺(IMS)",
      {output:pmf,electron:true,mode:"cat",cofactor:"Cytochromes b and c₁, Rieske [2Fe–2S] center"}],
    [cytc,water,"Complex IV","Cytochrome c oxidase",
      "2 cyt c(Fe²⁺) + ½ O₂ + 4 H⁺(matrix) → 2 cyt c(Fe³⁺) + H₂O + 2 H⁺(IMS)",
      {input:oxygen,output:pmf,electron:true,mode:"cat",cofactor:"Hemes a and a₃ and copper centers"}],
    [pmf,atp,"ATP synthase","Mitochondrial F₀F₁ ATP synthase",
      "ADP + Pᵢ → ATP + H₂O",
      {electron:true,mode:"ana",note:"Protons flow back to the matrix through F₀ and power ATP synthesis in F₁."}]
  ]);
  const complexI=reactions.find(r=>r.code==="Complex I");
  complexI.output=pmf;
  complexI.textbook=plantTextbook.respiration;
}

function reusePlantSchemes(entries) {
  for (const [key,original] of entries) {
    if (chemistry[original]) chemistry[key]=chemistry[original];
    if (mechanisms[original]) mechanisms[key]=mechanisms[original];
  }
}

reusePlantSchemes([
  ["oaaM_leaf:citM","oaa:citrate"],["citM:isoM_leaf","citrate:iso"],["fumM_leaf:malM","fum:mal"],
  ["malM:oaaM_leaf","mal:oaa"],["bpgC_leaf:pg3C","bpg:pg3"],["pg3C:pg2C_leaf","pg3:pg2"],
  ["pg2C_leaf:pepC_leaf","pg2:pep"],["pepC_leaf:pyrC_p","pep:pyrC"],
  ["g6pC:pglC_leaf","g6p:pgl"],["pglC_leaf:pg6C_leaf","pgl:pg6"],
  ["r5pC_leaf:prppC_leaf","r5p:prpp"],["g1p_s:udpg_s","g1p:udpg"],["g1p_c4_c:udpg_c4","g1p:udpg"],
  ["acoaS_leaf:mcoaS_leaf","acoaC:mcoa"],["fum_m:mal_m","fum:mal"],["mal_m:oaa_m","mal:oaa"]
]);

Object.assign(molecules,{
  nitrate:molecule("Nitrate",{
    n:[104,62,"N⁺"],o:[104,16,"O"],oa:[57,92,"O⁻"],ob:[155,92,"O⁻"]
  },[["n","o",2],["n","oa"],["n","ob"]],"One resonance contributor is drawn. The negative charge is delocalized."),
  nitrite:molecule("Nitrite",{
    n:[102,77,"N"],oa:[57,38,"O"],ob:[148,38,"O⁻"]
  },[["n","oa",2],["n","ob"]],"One resonance contributor is drawn."),
  malicAcid:molecule("L-Malic acid",{
    ...molecules.mal.atoms,
    a:[...molecules.mal.atoms.a.slice(0,2),"HOOC"],
    d:[...molecules.mal.atoms.d.slice(0,2),"COOH"]
  },molecules.mal.bonds,"The neutral acid is drawn. The vacuolar pool contains different protonation states.")
});

// ===== Scene: Plant Leaf Mesophyll Cell (Chloroplast · Peroxisome · Plant Mitochondrion · Cytosol) =====
// Verified PubMed citations (queried via NCBI E-utilities)
Object.assign(regulationSources, {
  trxReview:     { url: "https://pubmed.ncbi.nlm.nih.gov/18377232/", label: "Schürmann & Buchanan, 2008 (Antioxid. Redox Signal.)", context: "Review of the ferredoxin/thioredoxin system of oxygenic photosynthesis activating Calvin–Benson enzymes in the light." },
  rubiscoReview: { url: "https://pubmed.ncbi.nlm.nih.gov/18048372/", label: "Portis & Li, 2008 (J. Exp. Bot.)", context: "Review of Rubisco activase ATP-dependent conformational remodeling and light activation of Rubisco." },
  photoresp:     { url: "https://pubmed.ncbi.nlm.nih.gov/20403720/", label: "Bauwe & Hagemann, 2010 (Trends Plant Sci.)", context: "Review of the three-organelle photorespiratory C2 cycle spanning chloroplast, peroxisome and mitochondrion." },
  plantF26bp:    { url: "https://pubmed.ncbi.nlm.nih.gov/11762159/", label: "Nielsen & Stitt, 2001 (Planta)", context: "Plant leaf regulation of cytosolic PFP and cFBPase by fructose 2,6-bisphosphate during sucrose synthesis." },
  starchSucrose: { url: "https://pubmed.ncbi.nlm.nih.gov/23987811/", label: "Tuncel & Okita, 2013 (Plant Sci.)", context: "Allosteric regulation of plastidic ADP-glucose pyrophosphorylase (AGPase) by 3-PG (+) and Pᵢ (−) controlling starch synthesis." },
  thylakoid:     { url: "https://pubmed.ncbi.nlm.nih.gov/29887276/", label: "Li & Aro, 2018 (Trends Plant Sci.)", context: "Review of thylakoid Photosystem II/I electron transport, photoprotection and repair." }
});

// Register molecule mappings for all Plant Leaf nodes so every metabolite renders its ACS 1996 RDKit SVG
Object.assign(moleculeForNode, {
  co2S: "co2", rubp: "rubp", pg3S: "pg3", bpgS: "bpg", gapS: "gap", dhapS: "dhap",
  fbpS: "fbp", f6pS: "f6p", e4pS: "e4p", sbpS: "sbp", s7pS: "s7p", r5pS: "r5p", ru5pS: "ru5p",
  g6pS: "g6p", g1pS: "g1p", adpg: "adpg", starch: "starch",
  h2oL: "h2o", o2L: "o2", pqh2: "pqh2", nadphS: "nadph", atpS: "atp",
  pg2c: "pg2c", glycolateS: "glycolate", glycerateS: "glycerate",
  glycolateP: "glycolate", h2o2P: "h2o2", glyoxP: "glyoxylate", glyP: "gly",
  serP: "ser", hpyrP: "hpyr", glycerateP: "glycerate",
  glyM: "gly", serM: "ser", co2M: "co2", nh4M: "nh4",
  pyrM: "pyr", akgM: "akg", malM: "mal", nadhM_p: "nadh", qh2_p: "qh2", atpM_p: "atp",
  dhapC: "dhap", gapC: "gap", fbpC: "fbp", f6pC: "f6p", f26bpC: "f26bp",
  g6pC: "g6p", g1pC: "g1p", udpgC: "udpg", suc6p: "suc6p", suc: "suc", pg3C: "pg3", pyrC_p: "pyr"
});

const PLANT_LEAF_SCENE = (function () {
  const stroma = "Chloroplast stroma";
  const thylMem = "Thylakoid membrane";
  const lumen = "Thylakoid lumen";
  const perox = "Peroxisome";
  const mitoM = "Plant mitochondrial matrix";
  const mitoImm = "Plant inner mitochondrial membrane";
  const cyt = "Cytosol";

  const pNodes = {
    // --- Chloroplast Stroma: Calvin–Benson Cycle ---
    co2S:       { name: "Carbon dioxide", label: "CO₂ (stroma)", group: "carb", position: [5.5, 9.2, 0], location: stroma, anchor: true, info: "Atmospheric CO₂ diffuses through stomata and chloroplast envelopes to serve as the carboxylation substrate for Rubisco." },
    rubp:       { name: "D-Ribulose 1,5-bisphosphate", label: "Ribulose 1,5-BP", group: "carb", position: [3.4, 8.2, 0], location: stroma, anchor: true, info: "Five-carbon CO₂ acceptor of the Calvin–Benson cycle. Also reacts with O₂ in Rubisco's oxygenase side reaction to initiate photorespiration." },
    pg3S:       { name: "3-Phosphoglycerate", label: "3-PG (stroma)", group: "carb", position: [7.6, 8.2, 0], location: stroma, anchor: true, info: "First stable carbon-fixation product (2 molecules per CO₂ fixed) and potent allosteric activator of chloroplast AGPase for starch synthesis." },
    bpgS:       { name: "1,3-Bisphosphoglycerate", label: "1,3-BPG (stroma)", group: "carb", position: [9.0, 6.2, 0], location: stroma },
    gapS:       { name: "D-Glyceraldehyde 3-phosphate", label: "GAP (stroma)", group: "carb", position: [7.6, 4.0, 0], location: stroma, anchor: true },
    dhapS:      { name: "Dihydroxyacetone phosphate", label: "DHAP (stroma)", group: "carb", position: [4.2, 3.8, 0], location: stroma, anchor: true, info: "Primary triose phosphate exported to the cytosol via the triose-P / Pᵢ antiporter (TPT) in exchange for cytosolic inorganic phosphate." },
    fbpS:       { name: "D-Fructose 1,6-bisphosphate", label: "F1,6BP (stroma)", group: "carb", position: [10.4, 4.0, 0], location: stroma },
    f6pS:       { name: "D-Fructose 6-phosphate", label: "Fructose 6-P (stroma)", group: "carb", position: [12.2, 5.8, 0], location: stroma, anchor: true, info: "Branch point between regeneration of RuBP in the Calvin cycle and stromal starch synthesis." },
    e4pS:       { name: "D-Erythrose 4-phosphate", label: "Erythrose 4-P", group: "carb", position: [12.0, 8.0, 0], location: stroma },
    sbpS:       { name: "D-Sedoheptulose 1,7-bisphosphate", label: "Sedoheptulose 1,7-BP", group: "carb", position: [10.4, 9.8, 0], location: stroma },
    s7pS:       { name: "D-Sedoheptulose 7-phosphate", label: "Sedoheptulose 7-P", group: "carb", position: [7.8, 10.6, 0], location: stroma },
    r5pS:       { name: "D-Ribose 5-phosphate", label: "Ribose 5-P / Xu5P", group: "carb", position: [4.6, 10.7, 0], location: stroma },
    ru5pS:      { name: "D-Ribulose 5-phosphate", label: "Ribulose 5-P", group: "carb", position: [1.6, 9.6, 0], location: stroma },

    // --- Chloroplast Stroma: Starch Synthesis ---
    g6pS:       { name: "D-Glucose 6-phosphate", label: "Glucose 6-P (stroma)", group: "carb", position: [14.4, 6.2, 0], location: stroma },
    g1pS:       { name: "α-D-Glucose 1-phosphate", label: "Glucose 1-P (stroma)", group: "carb", position: [16.2, 7.6, 0], location: stroma },
    adpg:       { name: "ADP-α-D-glucose", label: "ADP-glucose", group: "carb", position: [16.2, 9.4, 0], location: stroma, anchor: true, info: "Activated glucosyl donor for plant starch synthesis (unlike animal glycogen or plant sucrose, which use UDP-glucose)." },
    starch:     { name: "Starch (amylose / amylopectin)", label: "Starch (chloroplast)", group: "carb", position: [14.0, 10.6, 0], location: stroma, anchor: true, info: "Temporary daytime carbon reserve deposited as granules inside the chloroplast stroma and degraded at night to maintain sucrose export." },

    // --- Chloroplast Thylakoid Light Reactions ---
    h2oL:       { name: "Water", label: "H₂O (lumen)", group: "energy", position: [0.8, 0.2, 0], location: lumen },
    o2L:        { name: "Dioxygen", label: "O₂", group: "energy", position: [2.0, -0.5, 0], location: lumen, anchor: true, info: "Generated by the Mn₄CaO₅ oxygen-evolving complex (OEC) of Photosystem II in the thylakoid lumen (2 H₂O → O₂ + 4 H⁺ + 4 e⁻)." },
    pqh2:       { name: "Plastoquinol", label: "PQH₂", group: "energy", position: [4.6, 1.4, 0], location: thylMem, anchor: true, info: "Lipid-soluble two-electron, two-proton carrier in the thylakoid bilayer (structural analog of mitochondrial ubiquinol)." },
    pcL:        { name: "Plastocyanin", label: "Plastocyanin", group: "energy", position: [8.8, 0.3, 0], location: lumen, desc: "Small soluble copper-containing lumenal electron carrier (Cu²⁺/Cu⁺) transferring single electrons from Cytochrome b₆f to Photosystem I (analogous to mitochondrial cytochrome c)." },
    hGradL:     { name: "Proton-motive force (thylakoid)", label: "H⁺ gradient (Δp)", group: "energy", position: [8.8, -0.55, 0], location: lumen, anchor: true, desc: "Acidic thylakoid lumen (ΔpH ≈ 3 units; pH ~5 in lumen vs pH ~8 in stroma) generated by PSII water splitting and Cyt b₆f Q-cycle proton pumping. Drives CF₀CF₁ ATP synthase into the stroma." },
    nadphS:     { name: "NADPH", label: "NADPH (stroma)", group: "energy", position: [11.8, 2.65, 0], location: stroma, anchor: true, info: "Generated on the stromal side by PSI → Ferredoxin → FNR; supplies reducing power to Calvin cycle GAPDH and (via Ferredoxin) activates Thioredoxin." },
    atpS:       { name: "ATP", label: "ATP (stroma)", group: "energy", position: [15.4, 2.75, 0], location: stroma, anchor: true, info: "Synthesized on the stromal side by rotary CF₀CF₁ ATP synthase; powers PGK, PRK, AGPase and GLYK." },

    // --- Photorespiration (3-Organelle C2 Cycle) ---
    pg2c:       { name: "2-Phosphoglycolate", label: "2-Phosphoglycolate", group: "amino", position: [0.6, 6.2, 0], location: stroma, anchor: true, info: "Toxic two-carbon byproduct of Rubisco oxygenation (RuBP + O₂ → 3-PG + 2-PG); inhibits triose-P isomerase and must be rapidly salvaged." },
    glycolateS: { name: "Glycolate", label: "Glycolate (stroma)", group: "amino", position: [0.3, 3.6, 0], location: stroma },
    glycerateS: { name: "D-Glycerate", label: "Glycerate (stroma)", group: "amino", position: [2.0, 5.4, 0], location: stroma },

    glycolateP: { name: "Glycolate", label: "Glycolate (peroxisome)", group: "amino", position: [0.6, -4.3, 0], location: perox, anchor: true },
    h2o2P:      { name: "Hydrogen peroxide", label: "H₂O₂", group: "energy", position: [-2.4, -5.5, 0], location: perox, info: "Produced by peroxisomal glycolate oxidase (GOX) and immediately detoxified by abundant peroxisomal catalase (2 H₂O₂ → 2 H₂O + O₂)." },
    glyoxP:     { name: "Glyoxylate", label: "Glyoxylate", group: "amino", position: [0.6, -6.5, 0], location: perox, anchor: true },
    glyP:       { name: "Glycine", label: "Glycine (peroxisome)", group: "amino", position: [1.4, -8.5, 0], location: perox },
    serP:       { name: "L-Serine", label: "Serine (peroxisome)", group: "amino", position: [-1.4, -8.5, 0], location: perox },
    hpyrP:      { name: "Hydroxypyruvate", label: "Hydroxypyruvate", group: "amino", position: [-3.2, -7.0, 0], location: perox },
    glycerateP: { name: "D-Glycerate", label: "Glycerate (peroxisome)", group: "amino", position: [-2.2, -4.3, 0], location: perox },

    // --- Plant Mitochondrion (GDC Photorespiration + TCA + Mirror-Image OXPHOS) ---
    glyM:       { name: "Glycine", label: "Glycine (matrix)", group: "amino", position: [6.0, -7.8, 0], location: mitoM, anchor: true },
    serM:       { name: "L-Serine", label: "Serine (matrix)", group: "amino", position: [6.0, -5.5, 0], location: mitoM, anchor: true },
    co2M:       { name: "Carbon dioxide", label: "CO₂", group: "amino", position: [7.8, -6.9, 0], location: mitoM, info: "One in four carbons diverted to 2-phosphoglycolate is lost as mitochondrial CO₂ during glycine decarboxylation (GDC)." },
    nh4M:       { name: "Ammonium", label: "NH₄⁺", group: "amino", position: [7.4, -4.4, 0], location: mitoM, info: "Photorespiratory NH₄⁺ released by GDC is rapidly reassimilated in the chloroplast stroma via the GS–GOGAT cycle." },
    pyrM:       { name: "Pyruvate", label: "Pyruvate (matrix)", group: "core", position: [9.6, -3.9, 0], location: mitoM },
    citM:       { molecule: "citrate", name: "Citrate", label: "Citrate (matrix)", group: "core", position: [12.0, -4.3, 0], location: mitoM, anchor: true },
    akgM:       { name: "α-Ketoglutarate", label: "α-KG (matrix)", group: "core", position: [13.6, -5.9, 0], location: mitoM },
    malM:       { name: "L-Malate", label: "Malate (matrix)", group: "core", position: [10.6, -6.2, 0], location: mitoM },
    nadhM_p:    { name: "NADH", label: "NADH (matrix)", group: "energy", position: [9.2, -8.1, 0], location: mitoM, anchor: true },
    qh2_p:      { name: "Ubiquinol", label: "QH₂ (IMM)", group: "energy", position: [11.8, -8.9, 0], location: mitoImm },
    atpM_p:     { name: "ATP", label: "ATP (matrix)", group: "energy", position: [16.2, -7.4, 0], location: mitoM, anchor: true },

    // --- Cytosol: Sucrose Synthesis & Glycolysis ---
    dhapC:      { name: "Dihydroxyacetone phosphate", label: "DHAP (cytosol)", group: "carb", position: [-5.2, 5.2, 0], location: cyt, anchor: true },
    gapC:       { name: "D-Glyceraldehyde 3-phosphate", label: "GAP (cytosol)", group: "carb", position: [-5.2, 2.8, 0], location: cyt },
    fbpC:       { name: "D-Fructose 1,6-bisphosphate", label: "F1,6BP (cytosol)", group: "carb", position: [-7.8, 6.4, 0], location: cyt },
    f6pC:       { name: "D-Fructose 6-phosphate", label: "Fructose 6-P (cytosol)", group: "carb", position: [-10.6, 6.8, 0], location: cyt, anchor: true },
    f26bpC:     { name: "D-Fructose 2,6-bisphosphate", label: "Fructose 2,6-BP", group: "carb", position: [-9.2, 8.8, 0], location: cyt, anchor: true, info: "Key plant cytosolic signal: inhibits cFBPase and activates pyrophosphate-dependent PFP, throttling sucrose synthesis when triose-P is low." },
    g6pC:       { name: "D-Glucose 6-phosphate", label: "Glucose 6-P (cytosol)", group: "carb", position: [-13.4, 6.8, 0], location: cyt },
    g1pC:       { name: "α-D-Glucose 1-phosphate", label: "Glucose 1-P (cytosol)", group: "carb", position: [-14.2, 9.0, 0], location: cyt },
    udpgC:      { name: "UDP-α-D-glucose", label: "UDP-glucose", group: "carb", position: [-11.8, 10.6, 0], location: cyt, anchor: true, info: "Activated glucosyl donor for cytosolic sucrose synthesis (contrast with ADP-glucose for chloroplast starch)." },
    suc6p:      { name: "Sucrose 6'-phosphate", label: "Sucrose 6'-P", group: "carb", position: [-8.2, 10.7, 0], location: cyt },
    suc:        { name: "Sucrose", label: "Sucrose", group: "carb", position: [-4.8, 10.6, 0], location: cyt, anchor: true, info: "Non-reducing disaccharide exported via phloem sieve tubes to feed roots, developing seeds, and non-photosynthetic sinks." },
    pg3C:       { name: "3-Phosphoglycerate", label: "3-PG (cytosol)", group: "carb", position: [-8.2, 1.4, 0], location: cyt },
    pyrC_p:     { name: "Pyruvate", label: "Pyruvate (cytosol)", group: "carb", position: [-8.2, -1.6, 0], location: cyt, anchor: true }
  };

  const pReactions = [
    // --- Calvin–Benson Cycle ---
    { from: "rubp", to: "pg3S", input: "co2S", group: "carb", mode: "ana", pathway: "Calvin–Benson cycle", name: "Rubisco (carboxylase)", code: "Rubisco", eq: "Ribulose 1,5-BP + CO₂ + H₂O → 2 × 3-phosphoglycerate + 2 H⁺", where: stroma, cofactor: "Mg²⁺, carbamylated Lys²⁰¹", note: "Most abundant protein on Earth. Activated in the light by rising stromal pH (~8), Mg²⁺ influx and Rubisco activase.", kegg: "map00710" },
    { from: "pg3S", to: "bpgS", links: ["atpS"], group: "carb", mode: "ana", crossType: "energy", pathway: "Calvin–Benson cycle", name: "Phosphoglycerate kinase (stroma)", code: "PGK·s", eq: "3-Phosphoglycerate + ATP ⇌ 1,3-bisphosphoglycerate + ADP", where: stroma, cofactor: "Mg²⁺", rev: true, kegg: "map00710" },
    { from: "bpgS", to: "gapS", links: ["nadphS"], group: "carb", mode: "ana", crossType: "redox", pathway: "Calvin–Benson cycle", name: "GAP dehydrogenase (NADPH-dependent)", code: "GAPDH·s", eq: "1,3-Bisphosphoglycerate + NADPH + H⁺ ⇌ GAP + NADP⁺ + Pᵢ", where: stroma, cofactor: "NADPH (light-activated via Thioredoxin)", rev: true, kegg: "map00710" },
    { from: "gapS", to: "dhapS", group: "carb", mode: "amph", pathway: "Calvin–Benson cycle", name: "Triose-phosphate isomerase (stroma)", code: "TPI·s", eq: "Glyceraldehyde 3-P ⇌ DHAP", where: stroma, rev: true, kegg: "map00710" },
    { from: "gapS", to: "fbpS", input: "dhapS", group: "carb", mode: "ana", pathway: "Calvin–Benson cycle", name: "Fructose-bisphosphate aldolase (stroma)", code: "FBA·s", eq: "GAP + DHAP ⇌ fructose 1,6-bisphosphate", where: stroma, rev: true, kegg: "map00710" },
    { from: "fbpS", to: "f6pS", group: "carb", mode: "ana", pathway: "Calvin–Benson cycle", name: "Fructose-1,6-bisphosphatase (stroma)", code: "sFBPase", eq: "Fructose 1,6-BP + H₂O → fructose 6-P + Pᵢ", where: stroma, cofactor: "Mg²⁺; Thioredoxin-reduced disulfide", note: "Irreversible regulatory valve of the Calvin cycle: reduced and activated in daylight by Ferredoxin–Thioredoxin, oxidized and switched off in darkness.", kegg: "map00710" },
    { from: "f6pS", to: "e4pS", group: "carb", mode: "amph", pathway: "Calvin–Benson cycle", name: "Transketolase (stromal step 1)", code: "TKT·s1", eq: "Fructose 6-P + GAP ⇌ erythrose 4-P + xylulose 5-P", where: stroma, cofactor: "TPP, Mg²⁺", rev: true, kegg: "map00710" },
    { from: "e4pS", to: "sbpS", group: "carb", mode: "ana", pathway: "Calvin–Benson cycle", name: "Aldolase (sedoheptulose-forming)", code: "FBA·s2", eq: "Erythrose 4-P + DHAP ⇌ sedoheptulose 1,7-BP", where: stroma, rev: true, kegg: "map00710" },
    { from: "sbpS", to: "s7pS", group: "carb", mode: "ana", pathway: "Calvin–Benson cycle", name: "Sedoheptulose-1,7-bisphosphatase", code: "SBPase", eq: "Sedoheptulose 1,7-BP + H₂O → sedoheptulose 7-P + Pᵢ", where: stroma, cofactor: "Mg²⁺; Thioredoxin-reduced disulfide", note: "Unique to the Calvin–Benson cycle (not in glycolysis/PPP); Thioredoxin-activated in light and a major flux-control point for carbon fixation.", kegg: "map00710" },
    { from: "s7pS", to: "r5pS", group: "carb", mode: "amph", pathway: "Calvin–Benson cycle", name: "Transketolase (stromal step 2)", code: "TKT·s2", eq: "Sedoheptulose 7-P + GAP ⇌ ribose 5-P + xylulose 5-P", where: stroma, cofactor: "TPP, Mg²⁺", rev: true, kegg: "map00710" },
    { from: "r5pS", to: "ru5pS", group: "carb", mode: "amph", multi: true, pathway: "Calvin–Benson cycle", name: "Ribose-5-P isomerase & epimerase", code: "RPI / RPE", eq: "Ribose 5-P / xylulose 5-P ⇌ ribulose 5-P", where: stroma, rev: true, steps: ["Ribose-5-phosphate isomerase (RPI): Ribose 5-P ⇌ Ribulose 5-P", "Ribulose-5-phosphate 3-epimerase (RPE): Xylulose 5-P ⇌ Ribulose 5-P"], kegg: "map00710" },
    { from: "ru5pS", to: "rubp", links: ["atpS"], group: "carb", mode: "ana", crossType: "energy", pathway: "Calvin–Benson cycle", name: "Phosphoribulokinase", code: "PRK", eq: "Ribulose 5-P + ATP → ribulose 1,5-BP + ADP", where: stroma, cofactor: "Mg²⁺; Thioredoxin-reduced disulfide", note: "Regenerates the CO₂ acceptor RuBP using stromal ATP; tightly regulated by Thioredoxin and CP12 complexation in the dark.", kegg: "map00710" },

    // --- Chloroplast Starch Synthesis ---
    { from: "f6pS", to: "g6pS", group: "carb", mode: "amph", pathway: "Chloroplast starch synthesis", name: "Glucose-6-P isomerase (stroma)", code: "PGI·s", eq: "Fructose 6-P ⇌ glucose 6-P", where: stroma, rev: true, kegg: "map00500" },
    { from: "g6pS", to: "g1pS", group: "carb", mode: "amph", pathway: "Chloroplast starch synthesis", name: "Phosphoglucomutase (stroma)", code: "PGM·s", eq: "Glucose 6-P ⇌ glucose 1-P", where: stroma, cofactor: "Mg²⁺", rev: true, kegg: "map00500" },
    { from: "g1pS", to: "adpg", links: ["atpS"], group: "carb", mode: "ana", crossType: "energy", pathway: "Chloroplast starch synthesis", name: "ADP-glucose pyrophosphorylase", code: "AGPase", eq: "Glucose 1-P + ATP → ADP-glucose + PPᵢ", where: stroma, cofactor: "Mg²⁺", note: "Committed, rate-limiting step of plant starch synthesis. Strongly activated by 3-PG (abundant during photosynthesis) and inhibited by Pᵢ (abundant in darkness).", kegg: "map00500" },
    { from: "adpg", to: "starch", group: "carb", mode: "ana", multi: true, pathway: "Chloroplast starch synthesis", name: "Starch synthase & branching enzyme", code: "SS / SBE", eq: "ADP-glucose + (α-1,4-glucan)ₙ → (α-1,4-glucan)ₙ₊₁ + ADP", where: stroma, steps: ["Starch synthases (GBSS / SS): add α-1,4-glucosyl residues from ADP-glucose", "Starch branching enzyme (SBE): introduces α-1,6 branches of amylopectin"], kegg: "map00500" },

    // --- Thylakoid Z-Scheme Light Reactions & Photophosphorylation ---
    { from: "h2oL", to: "pqh2", output: "o2L", group: "energy", mode: "ana", electron: true, pathway: "Thylakoid light reactions", name: "Photosystem II (water–plastoquinone oxidoreductase)", code: "PSII", eq: "2 H₂O + 2 PQ + 4 H⁺(stroma) + 4 hν → O₂ + 2 PQH₂ + 4 H⁺(lumen)", where: thylMem, cofactor: "P680 chlorophyll a, Pheophytin, Mn₄CaO₅ OEC, PQ_A/PQ_B", note: "Uses 680 nm light energy to split water on the lumenal face, releasing O₂ and protons into the lumen while reducing plastoquinone to plastoquinol (PQH₂).", kegg: "map00195" },
    { from: "pqh2", to: "pcL", output: "hGradL", group: "energy", mode: "ana", electron: true, pathway: "Thylakoid light reactions", name: "Cytochrome b₆f complex", code: "Cyt b₆f", eq: "PQH₂ + 2 PC(Cu²⁺) + 2 H⁺(stroma) → PQ + 2 PC(Cu⁺) + 4 H⁺(lumen)", where: thylMem, cofactor: "Heme b_L, b_H, f, [2Fe–2S] Rieske center", note: "Functional homolog of mitochondrial Complex III (Cyt bc₁). Runs a Q-cycle that pumps 4 H⁺ into the thylakoid lumen per 2 e⁻ passed to plastocyanin.", kegg: "map00195" },
    { from: "pcL", to: "nadphS", group: "energy", mode: "ana", electron: true, multi: true, pathway: "Thylakoid light reactions", name: "Photosystem I, Ferredoxin & FNR", code: "PSI / FNR", eq: "2 PC(Cu⁺) + NADP⁺ + H⁺(stroma) + 2 hν → 2 PC(Cu²⁺) + NADPH", where: thylMem, cofactor: "P700 chlorophyll a, [4Fe–4S] clusters, Ferredoxin, FAD (FNR)", note: "700 nm excitation drives electrons from plastocyanin to stromal Ferredoxin (Fd). Fd reduces NADP⁺ via FNR, reduces Thioredoxin via FTR, or recycles electrons to Cyt b₆f (cyclic electron flow) to raise the ATP/NADPH ratio.", steps: ["Photosystem I (P700): light-driven transfer from lumenal Plastocyanin to stromal Ferredoxin (Fd)", "Ferredoxin–NADP⁺ reductase (FNR): 2 Fd_red + NADP⁺ + H⁺ → 2 Fd_ox + NADPH", "Cyclic branch (PGR5/NDH): Fd_red → PQ → Cyt b₆f pumps extra H⁺ for ATP without making NADPH"], kegg: "map00195" },
    { from: "hGradL", to: "atpS", group: "energy", mode: "ana", electron: true, pathway: "Thylakoid light reactions", name: "Chloroplast ATP synthase (CF₀CF₁)", code: "CF₀CF₁", eq: "ADP + Pᵢ + ~4.67 H⁺(lumen) → ATP + H₂O + ~4.67 H⁺(stroma)", where: thylMem, cofactor: "CF₀ c₁₄-ring proton turbine, CF₁ α₃β₃γ catalytic head in stroma", note: "Mirror-image comparison with mitochondria: protons flow OUT of the acidic thylakoid lumen (pH ~5) into the alkaline stroma (pH ~8) to synthesize ATP directly where the Calvin cycle needs it.", kegg: "map00195" },

    // --- 3-Organelle Photorespiration (C2 Cycle) ---
    { from: "rubp", to: "pg2c", group: "amino", mode: "cat", crossType: "carbon", pathway: "Photorespiration (C2 cycle)", name: "Rubisco (oxygenase side reaction)", code: "Rubisco (O₂)", eq: "Ribulose 1,5-BP + O₂ → 3-phosphoglycerate + 2-phosphoglycolate + 2 H⁺", where: stroma, cofactor: "Mg²⁺", note: "O₂ competes with CO₂ at Rubisco's active site (especially under heat/drought when stomata close), producing 2-phosphoglycolate that requires a costly 3-organelle salvage loop.", kegg: "map00630" },
    { from: "pg2c", to: "glycolateS", group: "amino", mode: "cat", pathway: "Photorespiration (C2 cycle)", name: "Phosphoglycolate phosphatase", code: "PGLP", eq: "2-Phosphoglycolate + H₂O → glycolate + Pᵢ", where: stroma, cofactor: "Mg²⁺", kegg: "map00630" },
    { from: "glycolateS", to: "glycolateP", group: "amino", mode: "amph", transport: true, pathway: "Photorespiration (C2 cycle)", name: "Plastidial glycolate/glycerate translocator", code: "PLGG1", eq: "Glycolate (stroma) → glycolate (peroxisome)", where: "Chloroplast envelope / peroxisome", note: "Exports glycolate out of the chloroplast in counter-exchange with returning glycerate.", kegg: "map00630" },
    { from: "glycolateP", to: "glyoxP", output: "h2o2P", group: "amino", mode: "cat", crossType: "redox", pathway: "Photorespiration (C2 cycle)", name: "Glycolate oxidase & Catalase", code: "GOX / CAT", eq: "Glycolate + O₂ → glyoxylate + H₂O₂  (2 H₂O₂ → 2 H₂O + O₂)", where: perox, cofactor: "FMN (GOX); Heme (Catalase)", note: "Oxidizes glycolate to glyoxylate; toxic H₂O₂ is immediately decomposed by peroxisomal catalase.", kegg: "map00630" },
    { from: "glyoxP", to: "glyP", group: "amino", mode: "amph", pathway: "Photorespiration (C2 cycle)", name: "Glutamate/Serine–glyoxylate aminotransferase", code: "GGAT / SGAT", eq: "Glyoxylate + L-glutamate (or L-serine) → glycine + α-KG (or hydroxypyruvate)", where: perox, cofactor: "PLP", kegg: "map00630" },
    { from: "glyP", to: "glyM", group: "amino", mode: "amph", transport: true, pathway: "Photorespiration (C2 cycle)", name: "Glycine transfer (peroxisome → mitochondrion)", code: "Gly transport", eq: "Glycine (peroxisome) → glycine (mitochondrial matrix)", where: "Peroxisome / mitochondrial membranes", kegg: "map00630" },
    { from: "glyM", to: "serM", output: "co2M", links: ["nh4M", "nadhM_p"], group: "amino", mode: "cat", crossType: "nitrogen", multi: true, pathway: "Photorespiration (C2 cycle)", name: "Glycine decarboxylase complex & SHMT", code: "GDC / SHMT", eq: "2 Glycine + NAD⁺ + H₂O → L-serine + CO₂ + NH₄⁺ + NADH + H⁺", where: mitoM, cofactor: "PLP, lipoamide, FAD, THF, NAD⁺", note: "Core mitochondrial step of photorespiration: releases CO₂ (carbon loss), NH₄⁺ (reassimilated by chloroplast GS–GOGAT) and NADH (powers plant mitochondrial OXPHOS or malate valve).", steps: ["Glycine decarboxylase complex (GDC, P/H/T/L proteins): Gly + THF + NAD⁺ → 5,10-CH₂-THF + CO₂ + NH₄⁺ + NADH", "Serine hydroxymethyltransferase (SHMT1): Gly + 5,10-CH₂-THF + H₂O → L-Serine + THF"], kegg: "map00630" },
    { from: "serM", to: "serP", group: "amino", mode: "amph", transport: true, bend: 0.25, pathway: "Photorespiration (C2 cycle)", name: "Serine transfer (mitochondrion → peroxisome)", code: "Ser transport", eq: "L-Serine (mitochondrion) → L-serine (peroxisome)", where: "Mitochondrial / peroxisome membranes", kegg: "map00630" },
    { from: "serP", to: "hpyrP", group: "amino", mode: "amph", pathway: "Photorespiration (C2 cycle)", name: "Serine–glyoxylate aminotransferase", code: "SGAT", eq: "L-Serine + glyoxylate → hydroxypyruvate + glycine", where: perox, cofactor: "PLP", kegg: "map00630" },
    { from: "hpyrP", to: "glycerateP", group: "amino", mode: "ana", pathway: "Photorespiration (C2 cycle)", name: "Hydroxypyruvate reductase", code: "HPR1", eq: "Hydroxypyruvate + NADH + H⁺ → D-glycerate + NAD⁺", where: perox, cofactor: "NADH", kegg: "map00630" },
    { from: "glycerateP", to: "glycerateS", group: "amino", mode: "amph", transport: true, pathway: "Photorespiration (C2 cycle)", name: "Glycerate return (peroxisome → chloroplast)", code: "PLGG1 (in)", eq: "D-Glycerate (peroxisome) → D-glycerate (stroma)", where: "Peroxisome / chloroplast envelope", kegg: "map00630" },
    { from: "glycerateS", to: "pg3S", links: ["atpS"], group: "amino", mode: "ana", crossType: "carbon", pathway: "Photorespiration (C2 cycle)", name: "Glycerate 3-kinase", code: "GLYK", eq: "D-Glycerate + ATP → 3-phosphoglycerate + ADP", where: stroma, cofactor: "Mg²⁺", note: "Recovers 3 of the 4 carbons (75%) from two 2-phosphoglycolate molecules back into the Calvin–Benson cycle at the expense of ATP.", kegg: "map00630" },

    // --- Cytosolic Triose-P Export, Sucrose Synthesis & Glycolysis ---
    { from: "dhapS", to: "dhapC", group: "carb", mode: "amph", transport: true, rev: true, pathway: "Sucrose synthesis", name: "Triose-phosphate / Pᵢ antiporter", code: "TPT", eq: "DHAP / GAP (stroma) + Pᵢ (cytosol) ⇌ DHAP / GAP (cytosol) + Pᵢ (stroma)", where: "Chloroplast inner envelope", note: "Strict 1:1 exchange couples sucrose synthesis in the cytosol (which releases Pᵢ) directly to Calvin cycle ATP synthesis in the chloroplast.", kegg: "map00500" },
    { from: "dhapC", to: "gapC", group: "carb", mode: "amph", pathway: "Cytosolic glycolysis", name: "Cytosolic triose-P isomerase", code: "cTPI", eq: "DHAP ⇌ glyceraldehyde 3-P", where: cyt, rev: true, kegg: "map00010" },
    { from: "dhapC", to: "fbpC", input: "gapC", group: "carb", mode: "ana", pathway: "Sucrose synthesis", name: "Cytosolic aldolase", code: "cFBA", eq: "DHAP + GAP ⇌ fructose 1,6-BP", where: cyt, rev: true, kegg: "map00500" },
    { from: "fbpC", to: "f6pC", group: "carb", mode: "ana", pathway: "Sucrose synthesis", name: "Cytosolic FBPase & PPi-PFK (PFP)", code: "cFBPase / PFP", eq: "Fructose 1,6-BP + H₂O → fructose 6-P + Pᵢ  (opposed by F2,6BP-activated PFP)", where: cyt, cofactor: "Mg²⁺", note: "Primary cytosolic checkpoint partitioning triose-P toward sucrose: F2,6BP inhibits cFBPase and activates reversible PFP.", kegg: "map00500" },
    { from: "f6pC", to: "g6pC", group: "carb", mode: "amph", pathway: "Sucrose synthesis", name: "Cytosolic glucose-6-P isomerase", code: "cPGI", eq: "Fructose 6-P ⇌ glucose 6-P", where: cyt, rev: true, kegg: "map00500" },
    { from: "g6pC", to: "g1pC", group: "carb", mode: "amph", pathway: "Sucrose synthesis", name: "Cytosolic phosphoglucomutase", code: "cPGM", eq: "Glucose 6-P ⇌ glucose 1-P", where: cyt, cofactor: "Mg²⁺", rev: true, kegg: "map00500" },
    { from: "g1pC", to: "udpgC", group: "carb", mode: "ana", crossType: "energy", pathway: "Sucrose synthesis", name: "UDP-glucose pyrophosphorylase", code: "UGPase", eq: "Glucose 1-P + UTP ⇌ UDP-glucose + PPᵢ", where: cyt, cofactor: "Mg²⁺", rev: true, kegg: "map00500" },
    { from: "udpgC", to: "suc6p", links: ["f6pC"], group: "carb", mode: "ana", pathway: "Sucrose synthesis", name: "Sucrose-phosphate synthase", code: "SPS", eq: "UDP-glucose + fructose 6-P → sucrose 6'-P + UDP", where: cyt, note: "Key regulated enzyme of sucrose synthesis: allosterically activated by glucose 6-P, inhibited by Pᵢ, and modulated by light/dark phosphorylation.", kegg: "map00500" },
    { from: "suc6p", to: "suc", group: "carb", mode: "ana", pathway: "Sucrose synthesis", name: "Sucrose-phosphate phosphatase", code: "SPP", eq: "Sucrose 6'-P + H₂O → sucrose + Pᵢ", where: cyt, note: "Irreversible hydrolysis pulls sucrose synthesis forward and recycles Pᵢ back into the chloroplast via TPT.", kegg: "map00500" },
    { from: "gapC", to: "pg3C", group: "carb", mode: "cat", multi: true, pathway: "Cytosolic glycolysis", name: "Cytosolic GAPDH & PGK", code: "cGAPDH / cPGK", eq: "GAP + NAD⁺ + ADP + Pᵢ ⇌ 3-PG + NADH + ATP", where: cyt, rev: true, steps: ["Cytosolic GAPDH: GAP + NAD⁺ + Pᵢ ⇌ 1,3-BPG + NADH", "Cytosolic PGK: 1,3-BPG + ADP ⇌ 3-PG + ATP"], kegg: "map00010" },
    { from: "pg3C", to: "pyrC_p", group: "carb", mode: "cat", multi: true, pathway: "Cytosolic glycolysis", name: "Lower glycolysis (PGM → ENO → PK)", code: "cPGM / PK", eq: "3-Phosphoglycerate + ADP → pyruvate + ATP + H₂O", where: cyt, steps: ["Phosphoglycerate mutase (3-PG ⇌ 2-PG)", "Enolase (2-PG ⇌ PEP + H₂O)", "Pyruvate kinase (PEP + ADP → Pyruvate + ATP)"], kegg: "map00010" },
    { from: "pyrC_p", to: "pyrM", group: "core", mode: "cat", transport: true, bend: 0.25, pathway: "Plant mitochondrial respiration", name: "Mitochondrial pyruvate import", code: "MPC", eq: "Pyruvate (cytosol) → pyruvate (plant mitochondrial matrix)", where: mitoImm, kegg: "map00020" },

    // --- Plant Mitochondrion: TCA & Mirror-Image OXPHOS ---
    { from: "pyrM", to: "citM", group: "core", mode: "cat", multi: true, pathway: "Plant mitochondrial respiration", name: "Pyruvate dehydrogenase & Citrate synthase", code: "PDH / CS", eq: "Pyruvate + OAA + NAD⁺ → citrate + CO₂ + NADH", where: mitoM, steps: ["Pyruvate dehydrogenase (PDH): Pyruvate + CoA + NAD⁺ → Acetyl-CoA + CO₂ + NADH", "Citrate synthase (CS): Acetyl-CoA + OAA + H₂O → Citrate + CoA"], kegg: "map00020" },
    { from: "citM", to: "akgM", group: "core", mode: "cat", multi: true, pathway: "Plant mitochondrial respiration", name: "Aconitase & Isocitrate dehydrogenase", code: "ACO / IDH", eq: "Citrate + NAD⁺ → α-ketoglutarate + CO₂ + NADH", where: mitoM, steps: ["Aconitase: Citrate ⇌ Isocitrate", "NAD-IDH: Isocitrate + NAD⁺ → α-KG + CO₂ + NADH"], kegg: "map00020" },
    { from: "akgM", to: "malM", links: ["nadhM_p"], group: "core", mode: "cat", multi: true, pathway: "Plant mitochondrial respiration", name: "Lower TCA cycle (OGDH → FH)", code: "TCA (lower)", eq: "α-KG + 2 NAD⁺ + FAD + ADP → L-malate + CO₂ + NADH + QH₂ + ATP", where: mitoM, steps: ["α-KG dehydrogenase → Succinyl-CoA", "Succinyl-CoA synthetase → Succinate", "Complex II (SDH) → Fumarate + QH₂", "Fumarase → L-Malate"], kegg: "map00020" },
    { from: "malM", to: "citM", links: ["nadhM_p"], group: "core", mode: "cat", bend: -0.25, pathway: "Plant mitochondrial respiration", name: "Mitochondrial malate dehydrogenase", code: "mMDH", eq: "L-Malate + NAD⁺ ⇌ oxaloacetate + NADH + H⁺ (regenerates OAA for CS)", where: mitoM, rev: true, kegg: "map00020" },
    { from: "nadhM_p", to: "qh2_p", group: "energy", mode: "cat", electron: true, pathway: "Plant mitochondrial respiration", name: "Complex I (NADH:ubiquinone oxidoreductase)", code: "Complex I", eq: "NADH + Q + 5 H⁺(matrix) → NAD⁺ + QH₂ + 4 H⁺(IMS)", where: mitoImm, cofactor: "FMN, Fe–S clusters", note: "Oxidizes matrix NADH from TCA cycle and photorespiratory GDC, pumping 4 H⁺ down into the IMS (plus plants possess alternative rotenone-insensitive dehydrogenases).", kegg: "map00190" },
    { from: "qh2_p", to: "atpM_p", group: "energy", mode: "cat", electron: true, multi: true, pathway: "Plant mitochondrial respiration", name: "Complexes III, IV & F₀F₁ ATP synthase", code: "III / IV / V", eq: "QH₂ + ½O₂ + ADP + Pᵢ → Q + H₂O + ATP (via IMS H⁺ gradient Δp)", where: mitoImm, note: "Compare directly with the Chloroplast Thylakoid above: in both organelles, electron transport pumps H⁺ across the membrane and rotary ATP synthase returns H⁺ into the stroma or matrix to make ATP. Plant mitochondria also feature Alternative Oxidase (AOX) to dissipate excess redox load.", steps: ["Complex III (Cyt bc₁): QH₂ → Cytochrome c (pumps 4 H⁺ into IMS)", "Complex IV (Cyt c oxidase): Cyt c → O₂ → H₂O (pumps 2 H⁺ into IMS)", "F₀F₁ ATP synthase (Complex V): H⁺ returns from IMS → matrix to synthesize ATP"], kegg: "map00190" }
  ];

  // Thylakoid & Plant Mitochondrion transmembrane complexes
  expandC3Leaf(pNodes,pReactions,{stroma,thylMem,cyt,mitoM,mitoImm,perox});
  expandPlantRespiratoryChain(pNodes,pReactions,"qh2_p","atpM_p","c3",[
    [20.57,-10.88],[24.35,-7.55],[26.5,-9.2],[24.8,-10.87]
  ]);
  for(const r of pReactions) {
    if(r.pathway==="Calvin–Benson cycle")r.textbook=plantTextbook.calvin;
    if(r.pathway==="Photorespiration (C2 cycle)")r.textbook="§20.2, Figs. 20–20 to 20–22";
    if(r.pathway==="Thylakoid light reactions")r.textbook=plantTextbook.light;
  }

  const thylakoidComplexes = [
    { code: "PSII",       label: "PSII",   x: 2.3,  y: 1.4, kind: "ps",    hPump: "H⁺ (OEC)", hDir: "down", fill: "#cceee0", stroke: "#2b855b" },
    { code: "Cyt b₆f",    label: "b₆f",    x: 6.7,  y: 1.4, kind: "dimer", hPump: "4H⁺",      hDir: "down", fill: "#dfd9f3", stroke: "#6c5ba6" },
    { code: "PSI",  label: "PSI",    x: 10.8, y: 1.4, kind: "ps",    hPump: null,       hDir: null,   fill: "#cbe8d4", stroke: "#25704a" },
    { code: "CF₀CF₁",     label: "CF₁",    x: 14.8, y: 1.4, kind: "atp",   hPump: "H⁺",       hDir: "up",   fill: "#f5ebd0", stroke: "#b5852a" }
  ];
  const plantMitoComplexes = [
    { code: "Complex II",   label: "II",  x: 13.6, y: -10.05,kind: "peri", hPump: null, hDir: null, fill: "#d8e4f5", stroke: "#5d7ead" },
    { code: "Complex I",    label: "I",   x: 10.05, y: -10.05, kind: "L",     hPump: "4H⁺", hDir: "down", fill: "#dfd9f3", stroke: "#7868ad" },
    { code: "Complex III", label: "III", x: 18.25, y: -10.05, kind: "dimer", hPump: "4H⁺", hDir: "down", fill: "#dfd9f3", stroke: "#7868ad" },
    { code: "Complex IV", label: "IV",  x: 22.25, y: -10.05, kind: "trans", hPump: "2H⁺", hDir: "down", fill: "#dfd9f3", stroke: "#7868ad" },
    { code: "ATP synthase", label: "V",   x: 25.2, y: -10.05, kind: "atp",   hPump: "H⁺",  hDir: "up",   fill: "#d6efe6", stroke: "#468f7c" }
  ];

  pNodes.qh2_p.position=[16.15,-10.03,0];

  const pAnatomy = {
    chloroplast: { name: "Chloroplast", position: [18.9, 10.6, 0], anchor: [17.7, 10.2, 0], color: "#4c966b", text: "Double-membrane photosynthetic plastid. The outer/inner envelope encloses the alkaline stroma (Calvin–Benson cycle & starch) and the internal thylakoid membrane system (light reactions)." },
    stroma:      { name: "Stroma", position: [7.6, 11.3, 0], anchor: [7.6, 11.3, 0], color: "#4c966b", text: "Alkaline chloroplast interior (pH ~8 in light). Houses the Calvin–Benson cycle (Rubisco, PGK, GAPDH, FBPase, SBPase, PRK), chloroplast starch synthesis (AGPase), and GS–GOGAT nitrogen assimilation." },
    thylakoid:   { name: "Thylakoid", position: [18.9, 0.5, 0], anchor: [16.5, 0.5, 0], color: "#2f8554", text: "Houses the Z-scheme photosynthetic electron-transport chain (PSII → PQ → Cyt b₆f → PC → PSI → Fd → FNR) and rotary CF₀CF₁ ATP synthase. Water splitting and the Q-cycle acidify the lumen to pH ~5, driving ATP synthesis into the stroma." },
    peroxisome:  { name: "Peroxisome", position: [-0.8, -3.45, 0], anchor: [-0.8, -3.45, 0], color: "#c9964c", text: "Single-membrane organelle bridging chloroplast and mitochondrion in photorespiration. Oxidizes glycolate to glyoxylate (GOX), detoxifies H₂O₂ via catalase, and converts serine back to glycerate." },
    mitoP:       { name: "Mitochondrion", position: [32.6, -5.0, 0], anchor: [29.0, -5.0, 0], color: "#9e7c6b", text: "Hosts glycine decarboxylase (GDC/SHMT) of photorespiration alongside the TCA cycle and inner-membrane OXPHOS (Complexes I–V)." },
    cytosol:     { name: "Cytosol", position: [-13.6, 3.8, 0], anchor: [-13.6, 3.8, 0], color: "#6d859e", text: "Receives triose phosphates exported via TPT for sucrose biosynthesis (cFBPase / PFP / UDP-glucose / SPS / SPP → phloem export) and cytosolic glycolysis feeding plant mitochondria." }
  };

  const pZones = [
    { title: "Sucrose synthesis & Glycolysis", color: "#79b6b0", rect: [-15.8, -3.0, -3.1, 11.8], fill: true, bottomLabel: true },
    { title: "Calvin–Benson cycle", color: "#55a078", rect: [1.1, 3.0, 13.0, 11.15], fill: false, small: true },
    { title: "Oxidative pentose phosphate pathway", color: "#94a8bd", rect: [-24.65, -2.5, -16.5, 10.6], fill: true },
    { title: "Nitrogen assimilation", color: "#c7a15b", rect: [20.7, 3.0, 29.75, 12.1], fill: false, small: true },
    { title: "Fatty acid synthesis", color: "#d49b7c", rect: [29.75, .7, 38.4, 11.8], fill: false, small: true },
    { title: "Starch synthesis", color: "#79b6b0", rect: [13.3, 5.4, 17.2, 11.15], fill: false, small: true, bottomLabel: true }
  ];

  const pCaptions = [
    { title: "Glycolysis", pos: [-11.5, 1.8], color: "#4e8099", filter: "Glycolysis" },
    { title: "Photorespiration (C2)", pos: [-0.8, -9.25], color: "#a87228", filter: "Photorespiration" },
    { title: "TCA & OXPHOS", pos: [12.8, -3.4], color: "#5c759c", filter: "Respiration" }
  ];

  const pControls = [
    { src: "fdS_leaf", label: "Fd–Thioredoxin (Light)", target: "sFBPase", sign: 1, kind: "Redox (Light)", arc: 0.25, source: "trxReview", text: "In daylight, PSI-reduced Ferredoxin drives Ferredoxin–Thioredoxin reductase (FTR) to reduce a regulatory disulfide on stromal FBPase, activating the Calvin cycle." },
    { src: "fdS_leaf", label: "Fd–Thioredoxin (Light)", target: "SBPase", sign: 1, kind: "Redox (Light)", arc: 0.32, source: "trxReview", text: "Ferredoxin–Thioredoxin reduces regulatory disulfides on SBPase in the light; re-oxidation in the dark shuts down carbon fixation." },
    { src: "fdS_leaf", label: "Fd–Thioredoxin (Light)", target: "PRK", sign: 1, kind: "Redox (Light)", arc: -0.28, source: "trxReview", text: "Thioredoxin reduces phosphoribulokinase and releases it from the inhibitory CP12/GAPDH complex upon illumination." },
    { src: "fdS_leaf", label: "Fd–Thioredoxin (Light)", target: "GAPDH·s", sign: 1, kind: "Redox (Light)", arc: -0.22, source: "trxReview", text: "Light-driven Thioredoxin reduction activates chloroplast NADPH-dependent GAPDH." },
    { src: null, label: "pH ~8, Mg²⁺, Activase", target: "Rubisco", sign: 1, kind: "Covalent / ionic", source: "rubiscoReview", text: "Proton pumping into the thylakoid lumen raises stromal pH to ~8 and increases stromal Mg²⁺, promoting Rubisco carbamylation while Rubisco activase removes inhibitory sugar phosphates." },
    { src: "pg3S", label: "3-Phosphoglycerate", target: "AGPase", sign: 1, kind: "Allosteric", arc: -0.28, source: "starchSucrose", text: "High stromal 3-PG (signaling active CO₂ fixation) strongly activates AGPase to store excess carbon as chloroplast starch; high Pᵢ (darkness) inhibits AGPase." },
    { src: "f26bpC", label: "Fructose 2,6-BP", target: "PFP", sign: 1, kind: "Allosteric", arc: -.28, source: "plantF26bp", text: "Fructose 2,6-bisphosphate activates cytosolic PFP and favors glycolytic use of fructose 6-phosphate." },
    { src: "f26bpC", label: "Fructose 2,6-BP", target: "cFBPase", sign: -1, kind: "Allosteric", arc: 0.35, source: "plantF26bp", text: "Cytosolic fructose 2,6-bisphosphate potently inhibits cFBPase (blocking sucrose synthesis) while activating PFP (favoring glycolysis). High triose-P / 3-PG lowers F2,6BP in the light." },
    { src: "g6pC", label: "Glucose 6-P", target: "SPS", sign: 1, kind: "Allosteric", arc: -0.32, source: "lehninger", text: "Cytosolic glucose 6-phosphate allosterically activates sucrose-phosphate synthase (SPS), whereas inorganic phosphate (Pᵢ) inhibits it." },
    { src: null, label: "ΔpH & ADP", target: "CF₀CF₁", sign: 1, kind: "Chemiosmotic / Redox", source: "trxReview", text: "Thylakoid ΔpH and Thioredoxin-mediated reduction of the γ-subunit activate CF₀CF₁ ATP synthase in the light; in darkness oxidation locks the rotor to prevent futile ATP hydrolysis." }
  ];

  const pHormones = {
    light: {
      name: "Light (Day)",
      family: "Illumination state",
      description: "Active Z-scheme electron transport builds thylakoid ΔpH (lumen pH ~5, stroma pH ~8), drives ATP & NADPH production, reduces Thioredoxin to activate Calvin–Benson enzymes, and promotes both starch storage and sucrose export.",
      effects: {
        "PSII":         rule(1, "minutes", "Photons (680 nm) drive water oxidation at the Mn₄CaO₅ cluster and plastoquinone reduction.", "thylakoid"),
        "Cyt b₆f":      rule(1, "minutes", "Continuous PQH₂ oxidation pumps 4 H⁺ into the thylakoid lumen per 2 e⁻, establishing Δp.", "thylakoid"),
        "PSI":    rule(1, "minutes", "Photons (700 nm) reduce Ferredoxin, supplying NADPH (via FNR), Thioredoxin reduction, and cyclic e⁻ flow.", "thylakoid"),
        "CF₀CF₁":       rule(1, "minutes", "Thylakoid ΔpH and Thioredoxin reduction of the γ-subunit activate stromal ATP synthesis.", "trxReview"),
        "Rubisco":      rule(1, "minutes", "Alkaline stroma (pH ~8), Mg²⁺ efflux from lumen, and ATP-driven Rubisco activase unlock full carboxylase activity.", "rubiscoReview"),
        "sFBPase":      rule(1, "minutes", "Ferredoxin–Thioredoxin reduces regulatory disulfide bonds, activating stromal FBPase.", "trxReview"),
        "SBPase":       rule(1, "minutes", "Ferredoxin–Thioredoxin reduces regulatory disulfide bonds, activating SBPase for RuBP regeneration.", "trxReview"),
        "PRK":          rule(1, "minutes", "Thioredoxin reduction dissociates the CP12 complex and activates phosphoribulokinase.", "trxReview"),
        "GAPDH·s":      rule(1, "minutes", "Thioredoxin activates chloroplast NADPH-GAPDH to reduce 1,3-BPG into triose phosphates.", "trxReview"),
        "AGPase":       rule(1, "minutes", "High stromal 3-PG / Pᵢ ratio allosterically activates AGPase to deposit daytime starch.", "starchSucrose"),
        "cFBPase":rule(1, "minutes", "Exported triose-P lowers cytosolic F2,6BP, relieving cFBPase inhibition so carbon flows to sucrose.", "plantF26bp")
      }
    },
    dark: {
      name: "Dark (Night)",
      family: "Illumination state",
      description: "Without photons, thylakoid electron transport stops, stromal Thioredoxin re-oxidizes to lock Calvin–Benson enzymes and CF₀CF₁ (preventing ATP waste), chloroplast starch mobilizes for night sucrose supply, and plant mitochondria run OXPHOS.",
      effects: {
        "PSII":         rule(-1, "minutes", "No photochemical charge separation in darkness; water splitting halts.", "thylakoid"),
        "CF₀CF₁":       rule(-1, "minutes", "Re-oxidation of the γ-subunit disulfide locks CF₀CF₁ in the dark so stromal ATP is not hydrolyzed backward.", "trxReview"),
        "Rubisco":      rule(-1, "minutes", "Stromal pH drops toward ~7 and inhibitory sugar phosphates bind Rubisco in the absence of active Rubisco activase.", "rubiscoReview"),
        "sFBPase":      rule(-1, "minutes", "Re-oxidation of regulatory thiols inactivates stromal FBPase, preventing futile cycling with glycolysis.", "trxReview"),
        "SBPase":       rule(-1, "minutes", "Thioredoxin re-oxidation switches off SBPase in darkness.", "trxReview"),
        "PRK":          rule(-1, "minutes", "Oxidized PRK forms an inactive supramolecular complex with CP12 and GAPDH.", "trxReview"),
        "AGPase":       rule(-1, "minutes", "Rising stromal Pᵢ and falling 3-PG inhibit AGPase while nocturnal starch degradation supplies maltose/glucose for sucrose.", "starchSucrose"),
        "cFBPase":rule(-1, "minutes", "Rising cytosolic F2,6BP inhibits cFBPase and favors glycolytic flux toward mitochondrial respiration.", "plantF26bp"),
        "Starch hydrolysis": rule(1, "minutes", "Starch-derived sugars feed cytosolic metabolism at night.", "lehninger"),
        "Complex I":    rule(1, "minutes", "Mitochondrial respiration becomes the primary ATP generator in dark leaves.", "lehninger"),
        "ATP synthase": rule(1, "minutes", "Oxidative phosphorylation supplies cellular ATP throughout the night.", "lehninger")
      }
    }
  };

  const pGuide = [
    ["Thylakoid Z-scheme (PSII → PSI)", "Light splits H₂O at PSII, pumps H⁺ at Cyt b₆f, and generates stromal NADPH at PSI/FNR plus cyclic electron flow.", "PSII"],
    ["Mirror-image chemiosmosis (CF₀CF₁ vs V)", "Compare Chloroplast CF₀CF₁ (H⁺ flows Lumen → Stroma) directly with Plant Mitochondrion Complex V (H⁺ flows IMS → Matrix).", "CF₀CF₁"],
    ["Carbon fixation by Rubisco", "Rubisco fixes CO₂ onto RuBP to form two 3-PG molecules, activated in daylight by pH ~8, Mg²⁺ and Rubisco activase.", "Rubisco"],
    ["Thioredoxin light/dark valve", "Ferredoxin–Thioredoxin reduces disulfides on sFBPase, SBPase, PRK and GAPDH so the Calvin cycle runs only in sunlight.", "SBPase"],
    ["Starch (ADP-Glc) vs Sucrose (UDP-Glc)", "Chloroplasts store daytime starch via AGPase (activated by 3-PG), while cytosol exports phloem sucrose via UGPase/SPS.", "AGPase"],
    ["Starch at night", "Starch supplies soluble sugars, feeding cytosolic glycolysis and the oxidative pentose phosphate pathway.", "Starch hydrolysis"],
    ["Ferredoxin to organic nitrogen", "Nitrite reduction and GS–GOGAT connect photosynthetic reducing power, TCA carbon skeletons and photorespiratory ammonium recovery.", "NiR"],
    ["Plastid fatty acid synthesis", "The stroma uses ATP to produce malonyl-CoA and reducing power to build fatty acyl chains on ACP.", "Plastid ACC"],
    ["Cyclic photophosphorylation", "Reduced ferredoxin returns electrons to the plastoquinone–cytochrome b₆f chain. ATP production can increase relative to NADPH.", "Cyclic e⁻ return"],
    ["TPT triose-P / Pᵢ antiporter", "Strictly exchanges stromal DHAP/GAP for cytosolic Pᵢ released by sucrose synthesis, locking chloroplast & cytosol together.", "TPT"],
    ["Plant F2,6BP partitioning switch", "Cytosolic F2,6BP inhibits cFBPase and activates PFP, gating whether triose-P becomes exported sucrose or glycolytic pyruvate.", "cFBPase"],
    ["Photorespiration begins at Rubisco (O₂)", "Competing O₂ produces toxic 2-phosphoglycolate, launching the 3-organelle C2 salvage loop.", "Rubisco (O₂)"],
    ["Peroxisomal GOX & Catalase", "Glycolate oxidase converts glycolate to glyoxylate and H₂O₂, which abundant peroxisomal catalase immediately detoxifies.", "GOX / CAT"],
    ["Mitochondrial GDC releases CO₂ & NH₄⁺", "Two glycines condense into one serine plus CO₂, NH₄⁺ (to GS–GOGAT) and NADH, recovering 75% of carbon back to 3-PG.", "GDC / SHMT"]
  ];

  const pPathwayCatalog = [
    ["Calvin", "Calvin–Benson cycle", r => /Calvin/i.test(r.pathway || "")],
    ["Light", "Thylakoid light reactions", r => /Thylakoid/i.test(r.pathway || "")],
    ["Starch", "Chloroplast starch synthesis & mobilization", r => /starch/i.test(r.pathway || "")],
    ["Sucrose", "Cytosolic sucrose synthesis", r => /Sucrose/i.test(r.pathway || "")],
    ["Photorespiration", "Photorespiration (3-organelle C2)", r => /Photorespiration/i.test(r.pathway || "")],
    ["Glycolysis", "Cytosolic glycolysis", r => /glycolysis/i.test(r.pathway || "") || ["cPGI","cFBA"].includes(r.code)],
    ["Respiration", "Plant mitochondrial TCA & OXPHOS", r => /mitochondrial/i.test(r.pathway || "")],
    ["Nitrogen", "Nitrate assimilation & photorespiratory N recycling", r => r.pathway==="Nitrogen assimilation"],
    ["Fatty acids", "Plastid fatty acid synthesis", r => /fatty acid synthesis/i.test(r.pathway || "")],
    ["PPP", "Oxidative pentose phosphate pathway", r => /oxidative pentose/i.test(r.pathway || "")],
    ["Shuttle", "Triose phosphate shuttle", r => /shuttle/i.test(r.pathway || "")]
  ];

  function drawPlantOrganelles() {
    const scale = mapFrame().scale * camera.zoom;
    drawZones(false);
    ctx.save();
    ctx.lineJoin = "round"; ctx.lineCap = "round";

    chloroplastEnvelope(-1.65,12.95,39.55,-1.52,scale);

    // 2. Thylakoid sac inside bottom of chloroplast (x: 0.2..16.5, y: -0.75..1.4)
    const thA = project([0.2, 1.4]), thB = project([16.5, -0.75]);
    drawGranum(thA,thB,scale);
    roundedMembrane(thA,thB,"thylakoid",scale*.64,Math.max(2,scale*.11));
    // 3. Peroxisome (single-membrane vesicle, x: -4.2..2.7, y: -9.8..-3.0)
    const pxA = project([-5.25, -3.0]), pxB = project([3.6, -10.18]);
    organicEnvelope(pxA,pxB,"vesicle",Math.max(2,scale*.118));

    // 4. Plant Mitochondrion (double envelope, x: 4.5..17.8, y: -10.2..-2.8)
    const mtOutA = project([4.29,-2.62]), mtOutB = project([29.84,-11.67]);
    roundedMembrane(mtOutA,mtOutB,"outer",scale*.95,scale*.22);

    const mtInA = project([5.0, -3.35]), mtInB = project([29.05, -10.05]);
    matrixRim(mtInA,mtInB,scale);

    // Labels for IMS / Lumen
    ctx.fillStyle = "#4b7b60"; ctx.font = `italic ${clamp(scale * 0.18, 9, 13)}px Arial`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const lumLbl = project([5.4, -0.42]); mapCaption("Thylakoid lumen", lumLbl.x, lumLbl.y, clamp(scale*.18,9,13));
    ctx.fillStyle = "#8a7568";
    const imsLbl = project([7.95, -10.9]); mapCaption("Intermembrane space", imsLbl.x, imsLbl.y, clamp(scale*.18,9,13));

    ctx.restore();
    drawZones(true);
    drawMembraneProteins(thylakoidComplexes,["energy","carb"]);
    drawMembraneProteins(plantMitoComplexes,["energy","core"],.77);
  }


  return {
    id: "plantLeaf",
    title: "Plant Leaf Mesophyll Cell",
    panelTitle: "Light / Dark",
    panelContext: "Leaf mesophyll model · compare illumination states",
    panelEmptyText: "Choose Light or Dark to inspect Thioredoxin, Rubisco & F2,6BP control points.",
    panelHelp: "min: redox / allosteric / ionic control.<br>Compare thylakoid photophosphorylation above with mitochondrial OXPHOS below.",
    mapKeyHtml: '<span><strong>→</strong> Forward</span><span><strong>⇌</strong> Reversible</span><span><strong>┄&gt;</strong> Membrane transport</span><span><strong>─·─&gt;</strong> Multiple steps</span><span><strong>⇒</strong> Electron flow</span><span><strong>···</strong> Co-substrate / product</span></div><p>Drag to pan · Scroll to zoom · Click any metabolite, enzyme, thylakoid complex or organelle</p><p>C₃ Plant Leaf Mesophyll schematic uniting Chloroplast (Thylakoid Z-scheme, Calvin–Benson cycle, Starch), Cytosol (Sucrose &amp; Glycolysis), Peroxisome and Plant Mitochondrion (3-organelle Photorespiration &amp; OXPHOS).</p><p>Notice how both Chloroplast CF₀CF₁ and Mitochondrial Complex V use proton-motive force (Δp) to drive rotary ATP synthesis toward the stroma or matrix.</p>',
    groupLabels: { core: "TCA cycle", carb: "Calvin / Starch / Sucrose", amino: "Photorespiration & nitrogen", energy: "Light reactions & OXPHOS" },
    nodes: pNodes,
    reactions: pReactions,
    anatomy: pAnatomy,
    zones: pZones,
    pathwayCaptions: pCaptions,
    controls: pControls,
    hormones: pHormones,
    guide: pGuide,
    pathwayCatalog: pPathwayCatalog,
    drawOrganelle: drawPlantOrganelles,
    boundsExtras: () => [[-24.65, -11.45], [39.4, 16.2]]
  };
})();

// ===== Scene: C4 Plant Leaf (Kranz Anatomy: Mesophyll Cell + Bundle-Sheath Cell, NADP-ME Subtype) =====
Object.assign(regulationSources, {
  c4Hatch: { url: "https://pubmed.ncbi.nlm.nih.gov/32012/",    label: "Hatch, 1978 (Curr. Top. Cell. Regul.)", context: "Landmark review of C4 pathway enzymology and light/dark regulation in mesophyll and bundle-sheath cells." },
  c4Pepc:  { url: "https://pubmed.ncbi.nlm.nih.gov/11527421/", label: "Bakrim & Brulfert, 2001 (Biochem. Biophys. Res. Commun.)", context: "Light-induced PEPC kinase (PPCK) phosphorylates C4 PEPC to relieve allosteric malate inhibition." },
  c4Ppdk:  { url: "https://pubmed.ncbi.nlm.nih.gov/35876823/", label: "Om et al., 2022 (Plant Physiol.)", context: "Bifunctional PPDK regulatory protein (PDRP) activates PPDK by dephosphorylation in the light and inactivates it in darkness." },
  c4Sage:  { url: "https://pubmed.ncbi.nlm.nih.gov/24803502/", label: "Sage & Khoshravesh, 2014 (J. Exp. Bot.)", context: "Review of Kranz anatomy, bundle-sheath CO₂ concentration, and photorespiration suppression in C4 plants." }
});

Object.assign(moleculeForNode, {
  co2_air: "co2", co2_mc: "co2", hco3_m: "hco3", pep_c4: "pep", oaa_mc: "oaa",
  oaa_ms: "oaa", mal_ms: "mal", pyr_ms: "pyr", pep_ms: "pep",
  h2o_mc: "h2o", o2_mc: "o2", pqh2_mc: "pqh2", nadph_ms: "nadph", atp_ms: "atp",
  mal_bs: "mal", pyr_bs: "pyr", co2_bs: "co2", nadph_bs: "nadph",
  rubp_c4: "rubp", pg3_bs: "pg3", gap_bs: "gap", f6p_bs: "f6p", ru5p_bs: "ru5p",
  adpg_c4: "adpg", starch_c4: "starch", atp_bs: "atp", pqh2_bs: "pqh2",
  dhap_bsc: "dhap", udpg_c4: "udpg", suc_c4: "suc"
});

const C4_LEAF_SCENE = (function () {
  const mCyt = "Mesophyll cytosol";
  const mStr = "Mesophyll chloroplast (granal)";
  const mThy = "Mesophyll thylakoid (PSII + PSI)";
  const wall = "Suberized cell wall / plasmodesmata";
  const bsStr = "Bundle-sheath chloroplast (agranal)";
  const bsThy = "Bundle-sheath thylakoid (PSI cyclic)";
  const bsCyt = "Bundle-sheath cytosol";

  const c4Nodes = {
    // --- Mesophyll Cytosol (Initial C4 Fixation, NO Rubisco) ---
    co2_air:  { name: "Carbon dioxide", label: "CO₂ (air)", group: "carb", position: [-19.1, 9.6, 0], location: "Intercellular air space", anchor: true, info: "Enters mesophyll intercellular air spaces even when stomata are partially closed under hot, dry sunlight." },
    co2_mc: {name:"Carbon dioxide",label:"CO₂ (cytosol)",group:"carb",position:[-15.45,9.6,0],location:mCyt},
    hco3_m:   { name: "Bicarbonate", label: "HCO₃⁻", group: "carb", position: [-12.0, 9.6, 0], location: mCyt, anchor: true, info: "True inorganic carbon substrate of PEP carboxylase (PEPC); unlike Rubisco, PEPC cannot react with O₂." },
    pep_c4:   { name: "Phosphoenolpyruvate", label: "PEP (3C)", group: "carb", position: [-12.0, 6.6, 0], location: mCyt, anchor: true },
    oaa_mc:   { name: "Oxaloacetate", label: "Oxaloacetate (4C)", group: "core", position: [-7.0, 9.0, 0], location: mCyt, anchor: true, info: "First stable 4-carbon fixation product giving C4 photosynthesis its name." },

    // --- Mesophyll Chloroplast (Granal: PSII + PSI, NADP-MDH, PPDK) ---
    oaa_ms:   { name: "Oxaloacetate", label: "OAA (stroma)", group: "core", position: [-7.0, 3.2, 0], location: mStr },
    mal_ms:   { name: "L-Malate", label: "L-Malate (4C)", group: "core", position: [-3.8, 3.2, 0], location: mStr, anchor: true, info: "Carries BOTH fixed carbon (CO₂) and reducing power (2 electrons) from the mesophyll cell into the bundle-sheath cell." },
    pyr_ms:   { name: "Pyruvate", label: "Pyruvate (3C)", group: "core", position: [-4.2, -1.6, 0], location: mStr, anchor: true },
    pep_ms:   { name: "Phosphoenolpyruvate", label: "PEP (stroma)", group: "carb", position: [-12.0, -1.6, 0], location: mStr },
    h2o_mc:   { name: "Water", label: "H₂O", group: "energy", position: [-14.38, -6.08, 0], location: mThy },
    o2_mc:    { name: "Dioxygen", label: "O₂ (mesophyll)", group: "energy", position: [-13.35, -6.91, 0], location: mThy, anchor: true, info: "PSII evolves O₂ inside the mesophyll chloroplast — spatially separated from most Rubisco in the bundle sheath." },
    pqh2_mc:  { name: "Plastoquinol", label: "PQH₂", group: "energy", position: [-11.4, -5.2, 0], location: mThy },
    c4_pmf:   { name: "Thylakoid proton-motive force", label: "H⁺ gradient (Δp)", group: "energy", position: [-7.25,-6.38,0], location: mThy, info: "Water oxidation and electron transport build the gradient. Protons return to the stroma through ATP synthase. Plastoquinol carries electrons to cytochrome b₆f." },
    nadph_ms: { name: "NADPH", label: "NADPH", group: "energy", position: [-7.6, -3.6, 0], location: mStr, anchor: true },
    atp_ms:   { name: "ATP", label: "ATP (mesophyll)", group: "energy", position: [-4.6, -3.6, 0], location: mStr, anchor: true },

    // --- Bundle-Sheath Chloroplast (Agranal: No PSII, High CO2, Calvin Cycle, Starch) ---
    mal_bs:   { name: "L-Malate", label: "L-Malate (4C)", group: "core", position: [2.4, 3.2, 0], location: bsStr, anchor: true },
    pyr_bs:   { name: "Pyruvate", label: "Pyruvate (3C)", group: "core", position: [2.4, -1.6, 0], location: bsStr, anchor: true },
    co2_bs:   { name: "Carbon dioxide", label: "Concentrated CO₂", group: "carb", position: [6.0, 4.4, 0], location: bsStr, anchor: true, info: "NADP-ME releases CO₂ in the bundle sheath, increasing the local CO₂ concentration around Rubisco." },
    nadph_bs: { name: "NADPH", label: "NADPH (from malate)", group: "energy", position: [5.6, 1.4, 0], location: bsStr, anchor: true, info: "Delivered directly by NADP-ME decarboxylation, supplementing the limited linear electron flow in the bundle sheath of this NADP-ME example." },
    rubp_c4:  { name: "D-Ribulose 1,5-bisphosphate", label: "Ribulose 1,5-BP", group: "carb", position: [6.0, 6.6, 0], location: bsStr, anchor: true },
    pg3_bs:   { name: "3-Phosphoglycerate", label: "3-PG", group: "carb", position: [10.4, 6.4, 0], location: bsStr, anchor: true },
    gap_bs:   { name: "D-Glyceraldehyde 3-phosphate", label: "GAP / DHAP", group: "carb", position: [12.4, 3.4, 0], location: bsStr, anchor: true },
    f6p_bs:   { name: "D-Fructose 6-phosphate", label: "Fructose 6-P", group: "carb", position: [12.2, 0.2, 0], location: bsStr, anchor: true },
    ru5p_bs:  { name: "D-Ribulose 5-phosphate", label: "Ribulose 5-P", group: "carb", position: [8.6, 2.2, 0], location: bsStr },
    adpg_c4:  { name: "ADP-α-D-glucose", label: "ADP-glucose", group: "carb", position: [15.2, 2.0, 0], location: bsStr },
    starch_c4:{ name: "Starch", label: "Starch", group: "carb", position: [15.2, 5.4, 0], location: bsStr, anchor: true, info: "C4 plants store transient starch almost exclusively inside bundle-sheath chloroplasts." },
    pqh2_bs:  { name: "Plastoquinol", label: "PQH₂ (cyclic)", group: "energy", position: [5.4, -5.2, 0], location: bsThy },
    atp_bs:   { name: "ATP", label: "ATP (cyclic PSI)", group: "energy", position: [13.8, -3.6, 0], location: bsStr, anchor: true, info: "Generated by PSI cyclic photophosphorylation without water splitting (zero O₂ evolved near Rubisco)." },

    // --- Bundle-Sheath Cytosol (Sucrose -> Vascular Bundle / Phloem) ---
    dhap_bsc: { name: "Dihydroxyacetone phosphate", label: "DHAP (cytosol)", group: "carb", position: [7.6, 9.6, 0], location: bsCyt },
    udpg_c4:  { name: "UDP-α-D-glucose", label: "UDP-glucose", group: "carb", position: [11.6, 9.6, 0], location: bsCyt },
    suc_c4:   { name: "Sucrose", label: "Sucrose → Phloem", group: "carb", position: [15.4, 9.6, 0], location: bsCyt, anchor: true, info: "Synthesized right adjacent to leaf vascular veins for rapid phloem loading." }
  };

  const c4Reactions = [
    // --- Mesophyll C4 CO2 Pump ---
    { from:"co2_air",to:"co2_mc",group:"carb",mode:"amph",transport:true,pathway:"C4 carbon pump",
      name:"CO₂ diffusion into the mesophyll",code:"CO₂ entry",eq:"CO₂ (air) → CO₂ (cytosol)",where:"Mesophyll plasma membrane" },
    { from: "co2_mc", to: "hco3_m", group: "carb", mode: "amph", pathway: "C4 carbon pump", name: "Carbonic anhydrase", code: "CA", eq: "CO₂ + H₂O ⇌ HCO₃⁻ + H⁺", where: mCyt, rev: true, kegg: "map00710" },
    { from: "pep_c4", to: "oaa_mc", input: "hco3_m", group: "core", mode: "ana", crossType: "carbon", pathway: "C4 carbon pump", name: "PEP carboxylase", code: "PEPC", eq: "PEP + HCO₃⁻ → oxaloacetate + Pᵢ", where: mCyt, cofactor: "Mg²⁺", note: "High affinity for HCO₃⁻ and zero oxygenase activity — fixes carbon efficiently even when hot/dry conditions force stomata nearly shut. Light-induced PPCK phosphorylates PEPC to reduce malate feedback inhibition.", kegg: "map00710" },
    { from: "oaa_mc", to: "oaa_ms", group: "core", mode: "amph", transport: true, pathway: "C4 carbon pump", name: "Dicarboxylate transporter 1", code: "DiT1", eq: "Oxaloacetate (cytosol) → oxaloacetate (mesophyll stroma)", where: "Mesophyll chloroplast envelope" },
    { from: "oaa_ms", to: "mal_ms", links: ["nadph_ms"], group: "core", mode: "ana", crossType: "redox", pathway: "C4 carbon pump", name: "NADP-malate dehydrogenase", code: "NADP-MDH", eq: "Oxaloacetate + NADPH + H⁺ ⇌ L-malate + NADP⁺", where: mStr, cofactor: "NADPH; Thioredoxin-reduced", rev: true, note: "Light-activated by Ferredoxin–Thioredoxin; packages both CO₂ and reducing equivalents into malate.", kegg: "map00710" },
    { from: "mal_ms", to: "mal_bs", group: "core", mode: "amph", transport: true, pathway: "Kranz plasmodesmata", name: "Malate diffusion via plasmodesmata", code: "Plasmodesmata (4C)", eq: "L-Malate (mesophyll) → L-malate (bundle sheath)", where: wall, note: "Driven by a steep concentration gradient across dense plasmodesmata linking mesophyll and bundle-sheath cells." },

    // --- Bundle-Sheath Decarboxylation & Pyruvate Return ---
    { from: "mal_bs", to: "pyr_bs", output: "co2_bs", links: ["nadph_bs"], group: "core", mode: "cat", crossType: "carbon", pathway: "C4 carbon pump", name: "NADP-malic enzyme", code: "NADP-ME", eq: "L-Malate + NADP⁺ → pyruvate + CO₂ + NADPH", where: bsStr, cofactor: "Mg²⁺ / Mn²⁺, NADP⁺", note: "Decarboxylates malate inside the bundle-sheath chloroplast, concentrating CO₂ 10–20× around Rubisco while delivering NADPH.", kegg: "map00710" },
    { from: "pyr_bs", to: "pyr_ms", group: "core", mode: "amph", transport: true, pathway: "Kranz plasmodesmata", name: "Pyruvate return via plasmodesmata", code: "Plasmodesmata (3C)", eq: "Pyruvate (bundle sheath) → pyruvate (mesophyll)", where: wall, note: "Returns the 3-carbon skeleton to the mesophyll chloroplast to regenerate PEP." },
    { from: "pyr_ms", to: "pep_ms", links: ["atp_ms"], group: "carb", mode: "ana", crossType: "energy", pathway: "C4 carbon pump", name: "Pyruvate, phosphate dikinase", code: "PPDK", eq: "Pyruvate + ATP + Pᵢ → PEP + AMP + PPᵢ  (PPᵢ → 2 Pᵢ)", where: mStr, cofactor: "Mg²⁺", note: "Costs TWO high-energy phosphate bonds (ATP → AMP + 2 Pᵢ) per CO₂ pumped: C4 spends 5 ATP per CO₂ fixed (vs. 3 ATP in C3) to buy near-zero photorespiration. Light-activated by PDRP dephosphorylation.", kegg: "map00710" },
    { from: "pep_ms", to: "pep_c4", group: "carb", mode: "amph", transport: true, pathway: "C4 carbon pump", name: "PEP / Pᵢ antiporter", code: "PPT", rev: true, eq: "PEP (stroma) + Pᵢ (cytosol) ⇌ PEP (cytosol) + Pᵢ (stroma)", where: "Mesophyll chloroplast envelope" },

    // --- Mesophyll Granal Light Reactions (Full Z-Scheme: PSII + Cyt b6f + PSI + CF1) ---
    { from: "h2o_mc", to: "pqh2_mc", output: "o2_mc", group: "energy", mode: "ana", electron: true, pathway: "Mesophyll light reactions", name: "Mesophyll PSII (linear e⁻ flow)", code: "PSII (M)", eq: "2 H₂O + 2 PQ + 4 H⁺(stroma) + 4 hν → O₂ + 2 PQH₂ + 4 H⁺(lumen)", where: mThy, note: "Water oxidation releases protons into the lumen. Plastoquinone reduction takes up protons from the stroma. In this NADP-ME example, most oxygen evolution occurs in mesophyll chloroplasts." },
    { from: "pqh2_mc", to: "nadph_ms", group: "energy", mode: "ana", electron: true, multi: true, pathway: "Mesophyll light reactions", name: "Mesophyll Cyt b₆f, PSI & FNR", code: "b₆f / PSI (M)", eq: "PQH₂ + NADP⁺ + 3 H⁺(stroma) + 2 hν → PQ + NADPH + 4 H⁺(lumen)", where: mThy, output: "c4_pmf", steps: ["For each net PQH₂ oxidized, the b₆f Q cycle releases 4 H⁺ into the lumen and takes up 2 H⁺ from the stroma.", "PSI transfers electrons to ferredoxin. FNR uses two electrons and one more stromal proton to reduce NADP⁺."] },
    { from: "c4_pmf", to: "atp_ms", group: "energy", mode: "ana", electron: true, site: [-6.02, -5.2], pathway: "Mesophyll light reactions", name: "Mesophyll CF₀CF₁ ATP synthase", code: "CF₀CF₁ (M)", eq: "3 ADP + 3 Pᵢ + 14 H⁺(lumen) → 3 ATP + 3 H₂O + 14 H⁺(stroma)", where: mThy, note: "A full turn of the chloroplast c₁₄ rotor moves 14 protons into the stroma and drives formation of three ATP. PPDK uses ATP to regenerate PEP." },

    // --- Bundle-Sheath Agranal Light Reactions (Cyclic PSI ONLY, NO PSII!) ---
    { from: "pqh2_bs", to: "atp_bs", group: "energy", mode: "ana", electron: true, multi: true, pathway: "Bundle-sheath cyclic ATP", name: "Agranal PSI cyclic electron flow & CF₀CF₁", code: "PSI Cyclic / CF₁", eq: "Light (700 nm) → cyclic e⁻ (PSI → Fd → PQ → Cyt b₆f → PC → PSI) → Δp → ATP", where: bsThy, note: "NADP-ME bundle-sheath chloroplasts lack grana and have minimal PSII: they evolve virtually no O₂ near Rubisco and rely on cyclic PSI electron flow for Calvin-cycle ATP while NADP-ME supplies NADPH.", steps: ["PSI excites electrons to Ferredoxin (Fd)", "PGR5/NDH recycles Fd electrons to PQ → Cyt b₆f (pumps H⁺ into lumen)", "CF₀CF₁ synthesizes stromal ATP without O₂ evolution"] },

    // --- Bundle-Sheath Calvin–Benson Cycle (CO₂ concentration suppresses photorespiration) ---
    { from: "rubp_c4", to: "pg3_bs", input: "co2_bs", group: "carb", mode: "ana", pathway: "Calvin–Benson cycle", name: "Rubisco (bundle sheath)", code: "Rubisco", eq: "Ribulose 1,5-BP + CO₂ + H₂O → 2 × 3-phosphoglycerate", where: bsStr, cofactor: "Mg²⁺, carbamylated Lys²⁰¹", note: "CO₂ released by NADP-malic enzyme favors carboxylation over oxygenation. Some photorespiration still occurs.", kegg: "map00710" },
    { from: "pg3_bs", to: "gap_bs", links: ["atp_bs", "nadph_bs"], group: "carb", mode: "ana", multi: true, crossType: "redox", pathway: "Calvin–Benson cycle", name: "PGK & NADPH-GAPDH", code: "PGK / GAPDH", eq: "3-PG + ATP + NADPH + H⁺ → GAP + ADP + NADP⁺ + Pᵢ", where: bsStr, steps: ["PGK phosphorylates 3-PG using cyclic PSI ATP", "GAPDH reduces 1,3-BPG using malate-derived NADPH"], kegg: "map00710" },
    { from: "gap_bs", to: "f6p_bs", group: "carb", mode: "ana", multi: true, pathway: "Calvin–Benson cycle", name: "Aldolase & Stromal FBPase", code: "FBA / sFBPase", eq: "GAP + DHAP + H₂O → fructose 6-P + Pᵢ", where: bsStr, steps: ["Aldolase: GAP + DHAP ⇌ F1,6BP", "Thioredoxin-activated sFBPase: F1,6BP → F6P + Pᵢ"], kegg: "map00710" },
    { from: "f6p_bs", to: "ru5p_bs", group: "carb", mode: "ana", multi: true, pathway: "Calvin–Benson cycle", name: "TKT, SBPase, RPI & RPE", code: "SBPase / TKT", eq: "Fructose 6-P + GAP → ribulose 5-P (Calvin regeneration)", where: bsStr, steps: ["Transketolase & Aldolase → Sedoheptulose 1,7-BP", "Thioredoxin-activated SBPase → Sedoheptulose 7-P", "TKT / RPI / RPE → Ribulose 5-P"], kegg: "map00710" },
    { from: "ru5p_bs", to: "rubp_c4", links: ["atp_bs"], group: "carb", mode: "ana", crossType: "energy", pathway: "Calvin–Benson cycle", name: "Phosphoribulokinase", code: "PRK", eq: "Ribulose 5-P + ATP → ribulose 1,5-BP + ADP", where: bsStr, cofactor: "Mg²⁺; Thioredoxin-reduced", kegg: "map00710" },

    // --- Starch & Sucrose Export ---
    { from: "f6p_bs", to: "adpg_c4", links: ["atp_bs"], group: "carb", mode: "ana", multi: true, pathway: "Starch & Sucrose", name: "PGI, PGM & AGPase", code: "AGPase", eq: "Fructose 6-P + ATP → ADP-glucose + PPᵢ", where: bsStr, steps: ["PGI: F6P ⇌ G6P", "PGM: G6P ⇌ G1P", "AGPase (3-PG activated): G1P + ATP → ADP-glucose + PPᵢ"], kegg: "map00500" },
    { from: "adpg_c4", to: "starch_c4", group: "carb", mode: "ana", pathway: "Starch & Sucrose", name: "Starch synthase", code: "SS / SBE", eq: "ADP-glucose + (Glc)ₙ → (Glc)ₙ₊₁ + ADP", where: bsStr, kegg: "map00500" },
    { from: "gap_bs", to: "dhap_bsc", group: "carb", mode: "amph", transport: true, bend: -0.22, pathway: "Starch & Sucrose", name: "Triose-P / Pᵢ antiporter (TPT)", code: "TPT", eq: "Triose-P (stroma) + Pᵢ (cytosol) ⇌ Triose-P (cytosol) + Pᵢ (stroma)", where: "Bundle-sheath chloroplast envelope" },
    { from: "dhap_bsc", to: "udpg_c4", group: "carb", mode: "ana", multi: true, pathway: "Starch & Sucrose", name: "cFBPase, PGI, PGM & UGPase", code: "cFBPase / UGPase", eq: "2 Triose-P + UTP → UDP-glucose + PPᵢ + Pᵢ", where: bsCyt, steps: ["cAldolase & cFBPase → F6P", "cPGI & cPGM → G1P", "UGPase → UDP-glucose"], kegg: "map00500" },
    { from: "udpg_c4", to: "suc_c4", group: "carb", mode: "ana", multi: true, pathway: "Starch & Sucrose", name: "Sucrose-P synthase & phosphatase", code: "SPS / SPP", eq: "UDP-glucose + fructose 6-P + H₂O → sucrose + UDP + Pᵢ", where: bsCyt, steps: ["SPS: UDP-glucose + F6P → Sucrose 6'-P + UDP", "SPP: Sucrose 6'-P → Sucrose + Pᵢ"], kegg: "map00500" }
  ];

  expandC4Leaf(c4Nodes,c4Reactions,{mCyt,mStr,bsStr,bsCyt});
  for(const r of c4Reactions) if(/C4 carbon pump|Kranz plasmodesmata/.test(r.pathway))r.textbook=plantTextbook.c4;

  const mesophyllThylakoidComplexes = [
    { code: "PSII (M)",      label: "PSII", x: -13.8, y: -5.2, kind: "ps",    hPump: "H⁺",  hDir: "down", fill: "#cceee0", stroke: "#2b855b" },
    { code: "b₆f / PSI (M)", label: "b₆f",  x: -10.0, y: -5.2, kind: "dimer", hPump: "4H⁺", hDir: "down", fill: "#dfd9f3", stroke: "#6c5ba6" },
    { code: "b₆f / PSI (M)", label: "PSI",  x: -7.2,  y: -5.2, kind: "ps",    hPump: null,  hDir: null,   fill: "#cbe8d4", stroke: "#25704a" },
    { code: "CF₀CF₁ (M)",    label: "CF₁",  x: -6.02, y: -5.2, kind: "atp",   hPump: "H⁺",  hDir: "up",   fill: "#f5ebd0", stroke: "#b5852a" }
  ];

  const bsThylakoidComplexes = [
    { code: "PSI Cyclic / CF₁", label: "b₆f", x: 7.4,  y: -5.2, kind: "dimer", hPump: "4H⁺", hDir: "down", fill: "#dfd9f3", stroke: "#6c5ba6" },
    { code: "PSI Cyclic / CF₁", label: "PSI", x: 10.6, y: -5.2, kind: "ps",    hPump: null,  hDir: null,   fill: "#cbe8d4", stroke: "#25704a" },
    { code: "PSI Cyclic / CF₁", label: "CF₁", x: 14.0, y: -5.2, kind: "atp",   hPump: "H⁺",  hDir: "up",   fill: "#f5ebd0", stroke: "#b5852a" }
  ];

  const c4Anatomy = {
    mesophyllCell: { name: "Mesophyll cell", position: [-10.0, 10.9, 0], anchor: [-10.0, 10.9, 0], color: "#4e946d", text: "Outer Kranz cell exposed to intercellular air spaces. Fixes HCO₃⁻ via cytosolic PEPC (zero oxygenase activity) and pumps 4-carbon malate to the bundle sheath." },
    mesoChloro:    { name: "Granal chloroplast (PSII + PSI)", position: [-9.6, 4.1, 0], anchor: [-9.6, 4.1, 0], color: "#3d875f", text: "Contains stacked grana with active PSII and PSI (evolving O₂ safely away from Rubisco), Thioredoxin-activated NADP-MDH, and ATP-consuming PPDK." },
    kranzWall:     { name: "Suberized wall & plasmodesmata", position: [-1.3, 10.9, 0], anchor: [-1.3, 9.6, 0], color: "#a67d3d", text: "A suberized wall limits CO₂ leakage from the bundle-sheath cell, while dense plasmodesmata rapidly conduct malate in and pyruvate back." },
    bsCell:        { name: "Bundle-sheath cell", position: [18.9, 13.55, 0], anchor: [18.9, 13.55, 0], color: "#3b7d6e", text: "Deep Kranz cell ringing the leaf vascular bundle. Concentrates CO₂ around Rubisco, suppressing photorespiration and exporting sucrose directly to phloem." },
    bsChloro:      { name: "Agranal chloroplast (PSI cyclic · Rubisco)", position: [18.7, 8.9, 0], anchor: [18.7, 8.9, 0], color: "#2d7557", text: "Lacks grana and has minimal PSII (almost no O₂ evolved locally). Runs PSI cyclic electron flow for ATP while NADP-ME supplies both concentrated CO₂ and NADPH to the Calvin–Benson cycle." }
  };

  const c4Zones = [];
  const c4Captions = [];

  const c4Controls = [
    { src: "mal_ms", label: "Malate (Dark −; PPCK relieves in Light)", target: "PEPC", sign: -1, kind: "Allosteric / Covalent", arc: 0.36, source: "c4Pepc", text: "In darkness, malate potently inhibits PEPC. In daylight, light-induced PEPC kinase (PPCK) phosphorylates PEPC, making it ~10-fold less sensitive to malate inhibition." },
    { src: "nadph_ms", label: "Fd–Thioredoxin (Light)", target: "NADP-MDH", sign: 1, kind: "Redox (Light)", arc: -0.26, source: "trxReview", text: "Ferredoxin–Thioredoxin reduces regulatory disulfides on NADP-MDH in sunlight, locking malate synthesis to light reactions." },
    { src: null, label: "PDRP (Light dephos.)", target: "PPDK", sign: 1, kind: "Covalent", source: "c4Ppdk", text: "Bifunctional PPDK regulatory protein (PDRP) dephosphorylates and activates PPDK in the light, and phosphorylates/inactivates it in the dark to conserve ATP." },
    { src: "co2_bs", label: "Elevated CO₂", target: "Rubisco", sign: 1, kind: "Substrate supply", arc: -0.35, source: "c4Sage", text: "Concentrating CO₂ around Rubisco reduces the fraction of RuBP that undergoes oxygenation." },
    { src: "nadph_bs", label: "Fd–Thioredoxin (Light)", target: "sFBPase (BS)", sign: 1, kind: "Redox (Light)", arc: -0.28, source: "trxReview", text: "Light-reduced Thioredoxin activates stromal FBPase in the bundle-sheath Calvin cycle." },
    { src: "nadph_bs", label: "Fd–Thioredoxin (Light)", target: "PRK", sign: 1, kind: "Redox (Light)", arc: 0.25, source: "trxReview", text: "Thioredoxin activates bundle-sheath phosphoribulokinase during illumination." },
    { src: "pg3_bs", label: "3-Phosphoglycerate", target: "AGPase", sign: 1, kind: "Allosteric", arc: -0.26, source: "starchSucrose", text: "Stromal 3-PG allosterically activates bundle-sheath AGPase to store excess fixed carbon as starch." }
  ];

  const c4Hormones = {
    hotSun: {
      name: "Hot & Dry Sunlight",
      family: "Environmental state",
      description: "In bright light, mesophyll PEPC fixes bicarbonate. Malate carries carbon to the bundle sheath, where NADP-ME releases CO₂ near Rubisco and suppresses photorespiration.",
      effects: {
        "PEPC":            rule(1, "minutes", "Light-induced PPCK phosphorylates PEPC, relieving malate feedback inhibition.", "c4Pepc"),
        "NADP-MDH":        rule(1, "minutes", "Ferredoxin–Thioredoxin reduces and activates NADP-MDH.", "trxReview"),
        "PPDK":            rule(1, "minutes", "PDRP dephosphorylates and activates PPDK to regenerate PEP.", "c4Ppdk"),
        "PSII (M)":        rule(1, "minutes", "Mesophyll electron transport produces NADPH and builds the gradient for ATP synthesis.", "c4Hatch"),
        "NADP-ME":         rule(1, "minutes", "Concentrates CO₂ and releases NADPH inside the bundle-sheath chloroplast.", "c4Sage"),
        "PSI Cyclic / CF₁":rule(1, "minutes", "Agranal PSI cyclic electron flow synthesizes extra ATP without evolving O₂.", "c4Sage"),
        "Rubisco":         rule(1, "minutes", "Elevated bundle-sheath CO₂ favors Rubisco carboxylation.", "c4Sage"),
        "sFBPase (BS)":   rule(1, "minutes", "Thioredoxin activates bundle-sheath Calvin cycle enzymes.", "trxReview"),
        "PRK":             rule(1, "minutes", "Thioredoxin activates phosphoribulokinase for RuBP regeneration.", "trxReview")
      }
    },
    dark: {
      name: "Dark (Night)",
      family: "Environmental state",
      description: "Without light, the C4 CO₂ pump and Calvin cycle shut down synchronously: dephosphorylated PEPC is inhibited by malate, PDRP phosphorylates/inactivates PPDK, and Thioredoxin re-oxidizes NADP-MDH and Calvin enzymes.",
      effects: {
        "PEPC":            rule(-1, "minutes", "Dephosphorylated PEPC becomes highly sensitive to malate feedback inhibition.", "c4Pepc"),
        "NADP-MDH":        rule(-1, "minutes", "Thioredoxin re-oxidation inactivates NADP-MDH in darkness.", "trxReview"),
        "PPDK":            rule(-1, "minutes", "PDRP phosphorylates PPDK (using ADP), halting ATP consumption in the dark.", "c4Ppdk"),
        "PSII (M)":        rule(-1, "minutes", "No light-driven water splitting in darkness.", "thylakoid"),
        "PSI Cyclic / CF₁":rule(-1, "minutes", "Cyclic photophosphorylation halts in darkness.", "c4Hatch"),
        "Rubisco":         rule(-1, "minutes", "Calvin fixation stops while bundle-sheath starch mobilizes for night sucrose export.", "rubiscoReview"),
        "sFBPase (BS)":   rule(-1, "minutes", "Re-oxidized Thioredoxin locks stromal FBPase off.", "trxReview"),
        "PRK":             rule(-1, "minutes", "Re-oxidized Thioredoxin locks PRK off.", "trxReview")
      }
    }
  };

  const c4Guide = [
    ["Two-cell Kranz division of labor", "Unlike C3 leaves, C4 plants separate initial carbon capture (PEPC in Mesophyll) from Rubisco (Bundle-Sheath) across a wall that limits CO₂ leakage.", "PEPC"],
    ["PEPC has zero oxygenase activity", "PEP carboxylase fixes HCO₃⁻ instead of CO₂ and never reacts with O₂ — allowing C4 leaves to keep stomata narrower to conserve water.", "CA"],
    ["Malate exports both CO₂ and NADPH", "Mesophyll NADP-MDH reduces OAA to malate, which diffuses through plasmodesmata to deliver both carbon and electrons.", "Plasmodesmata (4C)"],
    ["The 2-ATP price of CO₂ pumping (PPDK)", "PPDK converts ATP to AMP and PPᵢ as pyruvate is phosphorylated. Hydrolysis of PPᵢ brings the cost to two ATP equivalents per CO₂.", "PPDK"],
    ["Bundle-sheath CO₂ concentration (NADP-ME)", "Decarboxylating malate behind a suberized wall raises local CO₂ and suppresses photorespiration.", "NADP-ME"],
    ["Bundle-sheath cyclic electron flow", "In this NADP-ME example, bundle-sheath PSII activity is low. Cyclic flow around PSI supports ATP production without net O₂ evolution.", "PSI Cyclic / CF₁"],
    ["Direct sucrose export to phloem", "Bundle-sheath cells ring leaf veins, exporting Calvin triose-P straight into sucrose for rapid phloem loading.", "SPS (BS)"]
  ];

  const c4PathwayCatalog = [
    ["Pump", "C4 CO₂ pump (PEPC · MDH · ME · PPDK)", r => /C4 carbon|Kranz/i.test(r.pathway || "")],
    ["LightM", "Mesophyll granal light reactions", r => /Mesophyll light/i.test(r.pathway || "")],
    ["CyclicBS", "Bundle-sheath cyclic PSI ATP", r => /cyclic/i.test(r.pathway || "")],
    ["Calvin", "Bundle-sheath Calvin–Benson cycle", r => /Calvin/i.test(r.pathway || "")],
    ["Export", "Starch & Phloem Sucrose", r => /Starch/i.test(r.pathway || "")]
  ];

  function drawC4Organelles() {
    const scale = mapFrame().scale * camera.zoom;
    ctx.save();
    ctx.lineJoin = "round"; ctx.lineCap = "round";

    // 1. Left Outer Frame: Mesophyll Cell (x: -17.0..-1.9, y: -9.0..11.2)
    const mcA = project([-17.0, 11.2]), mcB = project([-1.9, -9.0]);
    roundedMembrane(mcA,mcB,"wall",scale*1.12,Math.max(2.6,scale*.17));

    // 2. Right Outer Frame: Bundle-Sheath Cell (x: -0.7..17.4, y: -9.0..11.2)
    const bsA = project([-0.7, 14.0]), bsB = project([29.75, -9.0]);
    roundedMembrane(bsA,bsB,"wall",scale*1.12,Math.max(2.6,scale*.17));

    // 3. Center Suberized Cell Wall (x: -1.9..-0.7) pierced by 2 open Plasmodesmata channels at y = 3.2 and y = -1.6
    const wallTop = project([-1.9, 10.6]), wallBot = project([-0.7, -8.6]);
    ctx.fillStyle = "#efe2c8";
    ctx.strokeStyle = "#c4a064";
    ctx.lineWidth = Math.max(1.4, scale * 0.045);
    ctx.beginPath(); ctx.roundRect(wallTop.x, wallTop.y, wallBot.x - wallTop.x, wallBot.y - wallTop.y, scale * 0.18);
    ctx.fill(); ctx.stroke();
    // Draw 2 crisp plasmodesmata channel bridges cutting through the suberized wall
    for (const py of [6.1, .20]) {
      const pA = project([-2.05, py + 0.55]), pB = project([-0.55, py - 0.55]);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(pA.x, pA.y, pB.x - pA.x, pB.y - pA.y);
      ctx.strokeStyle = "#79a88e"; ctx.lineWidth = Math.max(1.3, scale * 0.04);
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pA.y);
      ctx.moveTo(pA.x, pB.y); ctx.lineTo(pB.x, pB.y);
      ctx.stroke();
    }

    // Mesophyll chloroplast and its granal thylakoid cutaway.
    chloroplastEnvelope(-16.48,4.65,-4.04,-8.42,scale);
    // Mesophyll Thylakoid sac (with PSII + PSI)
    const mThA = project([-15.3, -5.2]), mThB = project([-5.11, -7.5]);
    drawGranum(mThA,mThB,scale);
    roundedMembrane(mThA,mThB,"thylakoid",scale*.63,Math.max(2,scale*.115));

    chloroplastEnvelope(2.34,9.35,28.85,-8.46,scale);
    // Bundle-Sheath Agranal Thylakoid sac (Cyclic PSI only, NO PSII!)
    const bThA = project([4.0, -5.2]), bThB = project([15.6, -7.5]);
    roundedMembrane(bThA,bThB,"thylakoid",scale*.63,Math.max(2,scale*.115));

    // Prominent Cyclic electron flow arc above Bundle-Sheath PSI -> b6f
    const cycS = project([10.5, -4.6]), cycE = project([7.5, -4.6]), cycC = project([9.0, -3.5]);
    ctx.strokeStyle = "#3b7d6e"; ctx.lineWidth = Math.max(1.5, scale * 0.044); ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(cycS.x, cycS.y); ctx.quadraticCurveTo(cycC.x, cycC.y, cycE.x, cycE.y); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#2b6b5d"; ctx.font = `italic 600 ${clamp(scale * 0.17, 8.5, 12)}px Arial`;
    ctx.textAlign = "center"; ctx.textBaseline = "bottom";
    ctx.fillText("Cyclic e⁻ flow around PSI", cycC.x, cycC.y + 4);

    // Subtle lumen captions
    ctx.fillStyle = "#48785e"; ctx.font = `italic ${clamp(scale * 0.17, 8.5, 12)}px Arial`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const mLum = project([-9.2, -6.9]); mapCaption("Thylakoid lumen (PSII + PSI)", mLum.x, mLum.y, clamp(scale*.18,9,13));
    const bLum = project([10.2, -6.9]); mapCaption("Agranal thylakoid (ATP only)", bLum.x, bLum.y, clamp(scale*.18,9,13));

    ctx.restore();
    drawMembraneProteins(mesophyllThylakoidComplexes,["energy","carb"],.91);
    drawMembraneProteins(bsThylakoidComplexes,["energy","carb"],.91);
  }


  return {
    id: "c4Leaf",
    title: "C4 Plant Leaf (Kranz Anatomy)",
    panelTitle: "Conditions",
    panelContext: "C4 leaf (NADP-ME) · Mesophyll + Bundle-Sheath",
    panelEmptyText: "Choose a condition to see how C4 plants pump CO₂ and suppress photorespiration.",
    panelHelp: "C4 splits carbon fixation across two cells via plasmodesmata, spending two additional ATP equivalents per CO₂ at PPDK to suppress photorespiration.",
    mapKeyHtml: '<span><strong>→</strong> Forward</span><span><strong>⇌</strong> Reversible</span><span><strong>┄&gt;</strong> Membrane / plasmodesmata</span><span><strong>─·─&gt;</strong> Multiple steps</span><span><strong>⇒</strong> Electron flow</span><span><strong>···</strong> Co-substrate / product</span></div><p>Drag to pan · Scroll to zoom · Click any metabolite, enzyme, thylakoid complex or cell</p><p>Two-cell C4 Kranz leaf schematic (NADP-ME subtype): Mesophyll PEPC + NADP-MDH + PPDK coupled via plasmodesmata to Bundle-Sheath NADP-ME + Rubisco + agranal cyclic PSI.</p>',
    groupLabels: { core: "C4 Cycle (4C / 3C)", carb: "Calvin, Starch & Sucrose", energy: "Light reactions & Cyclic ATP" },
    nodes: c4Nodes,
    reactions: c4Reactions,
    anatomy: c4Anatomy,
    zones: c4Zones,
    pathwayCaptions: c4Captions,
    controls: c4Controls,
    hormones: c4Hormones,
    guide: c4Guide,
    pathwayCatalog: c4PathwayCatalog,
    drawOrganelle: drawC4Organelles,
    boundsExtras: () => [[-17.2, -9.2], [30.0, 14.25]]
  };
})();

// ===== Scene: Plant Germinating Oilseed Cell (Lipid Body · Glyoxysome · Mitochondrion · Cytosol) =====
Object.assign(regulationSources, {
  glyoxylate: { url: "https://pubmed.ncbi.nlm.nih.gov/11173291/", label: "Eastmond & Graham, 2001 (Trends Plant Sci.)", context: "Review of the glyoxylate cycle, β-oxidation and triacylglycerol-to-sucrose conversion in germinating oilseeds." }
});

Object.assign(moleculeForNode, {
  tag_s: "tag", fa_s: "pal", glyc_s: "glyc",
  acyl_g: "acylCoA", enoyl_g: "enoyl", h2o2_g: "h2o2", kacoa_g: "kacoa", acoa_g: "acoa",
  oaa_g: "oaa", cit_g: "citrate", iso_g: "iso", glyox_g: "glyoxylate", succ_g: "succ", mal_g: "mal",
  succ_m: "succ", fum_m: "fum", mal_m: "mal", oaa_m: "oaa", nadh_s: "nadh", qh2_s: "qh2", atp_s: "atp",
  mal_c: "mal", oaa_c: "oaa", pep_s: "pep", pg3_s: "pg3", gap_s: "gap", dhap_s: "dhap",
  g3p_s: "g3p", fbp_s: "fbp", f6p_s: "f6p", udpg_s: "udpg", suc6p_s: "suc6p", suc_s: "suc"
});

const PLANT_SEED_SCENE = (function () {
  const oilBody = "Lipid droplet (oleosome)";
  const glyox = "Glyoxysome";
  const mitoM = "Mitochondrial matrix";
  const mitoImm = "Inner mitochondrial membrane";
  const cyt = "Cytosol";

  const sNodes = {
    // --- Lipid Droplet (Oleosome) ---
    tag_s:   { name: "Triacylglycerol", label: "Triacylglycerol", group: "lipid", position: [-12.2, 9.4, 0], location: oilBody, anchor: true, info: "Dense storage oil in germinating seeds (e.g. castor bean, Arabidopsis, sunflower) mobilized in darkness to build sugars and cell walls." },
    fa_s:    { name: "Fatty acids", label: "Fatty acids", group: "lipid", position: [-9.6, 8.2, 0], location: oilBody, anchor: true },
    glyc_s:  { name: "Glycerol", label: "Glycerol", group: "lipid", position: [-14.2, 6.8, 0], location: oilBody, anchor: true, info: "Lipolytic glycerol feeds directly into cytosolic gluconeogenesis via glycerol kinase and G3P dehydrogenase." },

    // --- Glyoxysome: β-Oxidation ---
    acyl_g:  { name: "Fatty acyl-CoA", label: "Acyl-CoA", group: "lipid", position: [-3.6, 8.4, 0], location: glyox, anchor: true },
    enoyl_g: { name: "trans-Δ²-Enoyl-CoA", label: "Enoyl-CoA", group: "lipid", position: [-0.8, 9.8, 0], location: glyox },
    h2o2_g:  { name: "Hydrogen peroxide", label: "H₂O₂", group: "energy", position: [-3.4, 5.2, 0], location: glyox, anchor: true, info: "Unlike mitochondrial acyl-CoA dehydrogenase (which passes electrons to ETF-QO for ATP), glyoxysomal acyl-CoA oxidase transfers electrons directly to O₂ → H₂O₂, detoxified by catalase." },
    kacoa_g: { name: "3-Ketoacyl-CoA", label: "3-Ketoacyl-CoA", group: "lipid", position: [2.2, 9.8, 0], location: glyox },
    acoa_g:  { name: "Acetyl-CoA", label: "Acetyl-CoA", group: "lipid", position: [3.6, 6.6, 0], location: glyox, anchor: true, info: "Two acetyl-CoA molecules enter each turn of the glyoxylate cycle (at citrate synthase and malate synthase) to yield one net 4-carbon succinate." },

    // --- Glyoxysome: Glyoxylate Cycle ---
    oaa_g:   { name: "Oxaloacetate", label: "Oxaloacetate", group: "core", position: [7.6, 9.0, 0], location: glyox, anchor: true },
    cit_g:   { name: "Citrate", label: "Citrate", group: "core", position: [11.2, 10.2, 0], location: glyox, anchor: true },
    iso_g:   { name: "Isocitrate", label: "Isocitrate", group: "core", position: [14.8, 8.4, 0], location: glyox, anchor: true, info: "Branch point where plant glyoxysomes diverge from animals: isocitrate lyase cleaves isocitrate without losing CO₂." },
    glyox_g: { name: "Glyoxylate", label: "Glyoxylate", group: "core", position: [11.6, 5.8, 0], location: glyox, anchor: true, info: "Two-carbon intermediate generated by isocitrate lyase and condensed with a second acetyl-CoA by malate synthase." },
    succ_g:  { name: "Succinate", label: "Succinate (glyoxysome)", group: "core", position: [14.8, 3.8, 0], location: glyox, anchor: true, info: "Net 4-carbon product exported from the glyoxysome to the mitochondrion — enabling net fat-to-sugar conversion impossible in animals." },
    mal_g:   { name: "L-Malate", label: "L-Malate", group: "core", position: [8.0, 4.0, 0], location: glyox, anchor: true },

    // --- Seed Mitochondrion ---
    succ_m:  { name: "Succinate", label: "Succinate (matrix)", group: "core", position: [14.2, -2.8, 0], location: mitoM, anchor: true },
    fum_m:   { name: "Fumarate", label: "Fumarate", group: "core", position: [10.6, -2.6, 0], location: mitoM },
    mal_m:   { name: "L-Malate", label: "L-Malate (matrix)", group: "core", position: [6.8, -3.4, 0], location: mitoM, anchor: true },
    oaa_m:   { name: "Oxaloacetate", label: "Oxaloacetate (matrix)", group: "core", position: [6.8, -6.2, 0], location: mitoM },
    nadh_s:  { name: "NADH", label: "NADH (matrix)", group: "energy", position: [9.4, -6.6, 0], location: mitoM, anchor: true },
    qh2_s:   { name: "Ubiquinol", label: "QH₂", group: "energy", position: [12.2, -8.3, 0], location: mitoImm },
    atp_s:   { name: "ATP", label: "ATP (matrix)", group: "energy", position: [18.25, -6.1, 0], location: mitoM, anchor: true },

    // --- Cytosol: Gluconeogenesis -> Sucrose ---
    mal_c:   { name: "L-Malate", label: "L-Malate (cytosol)", group: "carb", position: [1.0, -4.2, 0], location: cyt, anchor: true },
    oaa_c:   { name: "Oxaloacetate", label: "Oxaloacetate (cytosol)", group: "carb", position: [1.0, -7.8, 0], location: cyt, anchor: true },
    pep_s:   { name: "Phosphoenolpyruvate", label: "PEP", group: "carb", position: [-2.8, -7.8, 0], location: cyt, anchor: true },
    pg3_s:   { name: "3-Phosphoglycerate", label: "3-PG", group: "carb", position: [-6.8, -7.8, 0], location: cyt },
    gap_s:   { name: "D-Glyceraldehyde 3-phosphate", label: "GAP", group: "carb", position: [-10.8, -7.4, 0], location: cyt },
    dhap_s:  { name: "Dihydroxyacetone phosphate", label: "DHAP", group: "carb", position: [-10.8, -4.2, 0], location: cyt, anchor: true },
    g3p_s:   { name: "sn-Glycerol 3-phosphate", label: "Glycerol 3-P", group: "lipid", position: [-14.2, -4.2, 0], location: cyt },
    fbp_s:   { name: "D-Fructose 1,6-bisphosphate", label: "F1,6BP", group: "carb", position: [-10.8, -0.8, 0], location: cyt },
    f6p_s:   { name: "D-Fructose 6-phosphate", label: "Fructose 6-P", group: "carb", position: [-7.6, -0.4, 0], location: cyt, anchor: true },
    udpg_s:  { name: "UDP-α-D-glucose", label: "UDP-glucose", group: "carb", position: [-4.2, -0.4, 0], location: cyt, anchor: true },
    suc6p_s: { name: "Sucrose 6'-phosphate", label: "Sucrose 6'-P", group: "carb", position: [-1.0, -0.4, 0], location: cyt },
    suc_s:   { name: "Sucrose", label: "Sucrose", group: "carb", position: [1.8, -0.4, 0], location: cyt, anchor: true, info: "Exported through nascent phloem to fuel root and shoot growth before the seedling reaches sunlight." }
  };

  const sReactions = [
    // --- Lipid Body Mobilization ---
    { from: "tag_s", to: "fa_s", output: "glyc_s", group: "lipid", mode: "cat", pathway: "Lipid body mobilization", name: "Triacylglycerol lipase (SDP1)", code: "SDP1", eq: "Triacylglycerol + 3 H₂O → 3 fatty acids + glycerol", where: oilBody, note: "Initiates oil mobilization upon seed imbibition and germination.", kegg: "map00561" },
    { from: "fa_s", to: "acyl_g", group: "lipid", mode: "cat", transport: true, pathway: "Glyoxysomal β-oxidation", name: "Peroxisomal ABC transporter & LACS6/7", code: "PXA1 / LACS", eq: "Fatty acid + CoA-SH + ATP → fatty acyl-CoA + AMP + PPᵢ", where: "Glyoxysome membrane", cofactor: "Mg²⁺, ATP", note: "Imports fatty acids across the glyoxysomal membrane and activates them inside the lumen.", kegg: "map00071" },

    // --- Glyoxysomal β-Oxidation ---
    { from: "acyl_g", to: "enoyl_g", output: "h2o2_g", group: "lipid", mode: "cat", crossType: "redox", pathway: "Glyoxysomal β-oxidation", name: "Acyl-CoA oxidase & Catalase", code: "ACX / CAT", eq: "Acyl-CoA + O₂ → trans-Δ²-enoyl-CoA + H₂O₂  (2 H₂O₂ → 2 H₂O + O₂)", where: glyox, cofactor: "FAD (ACX); Heme (Catalase)", note: "Key contrast with mammalian mitochondria: electrons go directly to O₂ rather than the respiratory chain, dissipating energy as heat while catalase destroys H₂O₂.", kegg: "map00071" },
    { from: "enoyl_g", to: "kacoa_g", group: "lipid", mode: "cat", multi: true, pathway: "Glyoxysomal β-oxidation", name: "Multifunctional protein (hydratase / DH)", code: "MFP2", eq: "trans-Δ²-Enoyl-CoA + H₂O + NAD⁺ → 3-ketoacyl-CoA + NADH + H⁺", where: glyox, cofactor: "NAD⁺", steps: ["2-trans-Enoyl-CoA hydratase → L-3-hydroxyacyl-CoA", "L-3-Hydroxyacyl-CoA dehydrogenase → 3-ketoacyl-CoA + NADH"], kegg: "map00071" },
    { from: "kacoa_g", to: "acoa_g", group: "lipid", mode: "cat", pathway: "Glyoxysomal β-oxidation", name: "3-Ketoacyl-CoA thiolase", code: "KAT2", eq: "3-Ketoacyl-CoA (Cₙ) + CoA-SH → acetyl-CoA + acyl-CoA (Cₙ₋₂)", where: glyox, note: "Repeats sequentially to cleave entire long-chain fatty acids into acetyl-CoA units inside the glyoxysome.", kegg: "map00071" },

    // --- Glyoxylate Cycle ---
    { from: "oaa_g", to: "cit_g", input: "acoa_g", group: "core", mode: "ana", crossType: "carbon", pathway: "Glyoxylate cycle", name: "Glyoxysomal citrate synthase", code: "CSY", eq: "Oxaloacetate + acetyl-CoA + H₂O → citrate + CoA-SH", where: glyox, kegg: "map00630" },
    { from: "cit_g", to: "iso_g", group: "core", mode: "amph", pathway: "Glyoxylate cycle", name: "Aconitase (glyoxysome/cytosol)", code: "ACO", eq: "Citrate ⇌ isocitrate", where: glyox, cofactor: "[4Fe–4S] cluster", rev: true, kegg: "map00630" },
    { from: "iso_g", to: "glyox_g", output: "succ_g", group: "core", mode: "ana", crossType: "carbon", pathway: "Glyoxylate cycle", name: "Isocitrate lyase", code: "ICL", eq: "Isocitrate → glyoxylate + succinate", where: glyox, cofactor: "Mg²⁺", note: "Signature plant/microbial enzyme absent in vertebrates. Bypasses both CO₂-releasing steps of the TCA cycle so fat carbons can be converted into net carbohydrate.", kegg: "map00630" },
    { from: "glyox_g", to: "mal_g", input: "acoa_g", group: "core", mode: "ana", crossType: "carbon", pathway: "Glyoxylate cycle", name: "Malate synthase", code: "MLS", eq: "Glyoxylate + acetyl-CoA + H₂O → L-malate + CoA-SH", where: glyox, cofactor: "Mg²⁺", note: "Second unique enzyme of the glyoxylate cycle: incorporates a second acetyl-CoA to regenerate the 4-carbon backbone.", kegg: "map00630" },
    { from: "mal_g", to: "oaa_g", group: "core", mode: "amph", pathway: "Glyoxylate cycle", name: "Glyoxysomal malate dehydrogenase", code: "gMDH", eq: "L-Malate + NAD⁺ ⇌ oxaloacetate + NADH + H⁺", where: glyox, cofactor: "NAD⁺", rev: true, kegg: "map00630" },

    // --- Mitochondrion: Succinate -> Malate & OXPHOS ---
    { from: "succ_g", to: "succ_m", group: "core", mode: "amph", transport: true, pathway: "Mitochondrial relay", name: "Succinate transfer (glyoxysome → matrix)", code: "DIC", eq: "Succinate (glyoxysome) → succinate (mitochondrial matrix)", where: "Glyoxysome / mitochondrial membranes", kegg: "map00020" },
    { from: "succ_m", to: "fum_m", output: "qh2_s", group: "core", mode: "cat", crossType: "redox", pathway: "Mitochondrial relay", name: "Succinate dehydrogenase (Complex II)", code: "Complex II", eq: "Succinate + Q → fumarate + QH₂", where: mitoImm, cofactor: "FAD, Fe–S clusters", note: "Oxidizes glyoxysome-derived succinate while feeding electrons into OXPHOS.", kegg: "map00020" },
    { from: "fum_m", to: "mal_m", group: "core", mode: "amph", pathway: "Mitochondrial relay", name: "Mitochondrial fumarase", code: "FH", eq: "Fumarate + H₂O ⇌ L-malate", where: mitoM, rev: true, kegg: "map00020" },
    { from: "mal_m", to: "oaa_m", output: "nadh_s", group: "core", mode: "cat", pathway: "Mitochondrial relay", name: "Mitochondrial malate dehydrogenase", code: "mMDH", eq: "L-Malate + NAD⁺ ⇌ oxaloacetate + NADH + H⁺", where: mitoM, cofactor: "NAD⁺", rev: true, note: "Part of the malate pool is oxidized for mitochondrial NADH/ATP generation while the rest exits to drive gluconeogenesis.", kegg: "map00020" },
    { from: "nadh_s", to: "qh2_s", group: "energy", mode: "cat", electron: true, pathway: "Mitochondrial OXPHOS", name: "Complex I (NADH dehydrogenase)", code: "Complex I", eq: "NADH + Q + 5 H⁺(matrix) → NAD⁺ + QH₂ + 4 H⁺(IMS)", where: mitoImm, cofactor: "FMN, Fe–S clusters", kegg: "map00190" },
    { from: "qh2_s", to: "atp_s", group: "energy", mode: "cat", electron: true, multi: true, pathway: "Mitochondrial OXPHOS", name: "Complexes III, IV & F₀F₁ ATP synthase", code: "III / IV / V", eq: "QH₂ + ½O₂ + ADP + Pᵢ → Q + H₂O + ATP", where: mitoImm, note: "Supplies ATP needed by cytosolic PEPCK, PGK and UGPase to drive gluconeogenesis in darkness.", steps: ["Complex III (Cyt bc₁): pumps 4 H⁺ into IMS", "Complex IV (Cyt c oxidase): pumps 2 H⁺ into IMS", "F₀F₁ ATP synthase (Complex V): synthesizes matrix ATP"], kegg: "map00190" },

    // --- Cytosol: Gluconeogenesis -> Sucrose ---
    { from: "mal_m", to: "mal_c", group: "carb", mode: "ana", transport: true, crossType: "carbon", pathway: "Gluconeogenesis", name: "Malate export (matrix → cytosol)", code: "Malate export", eq: "L-Malate (matrix) → L-malate (cytosol)", where: mitoImm, kegg: "map00010" },
    { from: "mal_c", to: "oaa_c", group: "carb", mode: "ana", pathway: "Gluconeogenesis", name: "Cytosolic malate dehydrogenase", code: "cMDH", eq: "L-Malate + NAD⁺ ⇌ oxaloacetate + NADH + H⁺", where: cyt, cofactor: "NAD⁺", rev: true, note: "Supplies cytosolic NADH needed downstream at GAPDH.", kegg: "map00010" },
    { from: "oaa_c", to: "pep_s", links: ["atp_s"], group: "carb", mode: "ana", crossType: "energy", pathway: "Gluconeogenesis", name: "Phosphoenolpyruvate carboxykinase (ATP)", code: "PEPCK", eq: "Oxaloacetate + ATP → PEP + ADP + CO₂", where: cyt, cofactor: "Mn²⁺ / Mg²⁺ (plant PEPCK uses ATP, unlike mammalian GTP)", note: "Rate-controlling entry into plant gluconeogenesis; 25% of lipid carbon is lost as CO₂ here, giving 75% net carbon efficiency to sucrose.", kegg: "map00010" },
    { from: "pep_s", to: "pg3_s", group: "carb", mode: "ana", multi: true, pathway: "Gluconeogenesis", name: "Enolase & Phosphoglycerate mutase", code: "ENO / PGM", eq: "PEP + H₂O ⇌ 3-phosphoglycerate", where: cyt, rev: true, steps: ["Enolase: PEP + H₂O ⇌ 2-phosphoglycerate", "Phosphoglycerate mutase: 2-PG ⇌ 3-PG"], kegg: "map00010" },
    { from: "pg3_s", to: "gap_s", group: "carb", mode: "ana", multi: true, pathway: "Gluconeogenesis", name: "PGK & GAPDH (gluconeogenic direction)", code: "PGK / GAPDH", eq: "3-PG + ATP + NADH + H⁺ ⇌ GAP + ADP + NAD⁺ + Pᵢ", where: cyt, rev: true, steps: ["Phosphoglycerate kinase: 3-PG + ATP ⇌ 1,3-BPG + ADP", "GAPDH: 1,3-BPG + NADH ⇌ GAP + NAD⁺ + Pᵢ"], kegg: "map00010" },
    { from: "gap_s", to: "dhap_s", group: "carb", mode: "amph", pathway: "Gluconeogenesis", name: "Triose-phosphate isomerase", code: "TPI", eq: "GAP ⇌ DHAP", where: cyt, rev: true, kegg: "map00010" },
    { from: "glyc_s", to: "g3p_s", group: "lipid", mode: "cat", pathway: "Lipid body mobilization", name: "Glycerol kinase", code: "GK", eq: "Glycerol + ATP → sn-glycerol 3-phosphate + ADP", where: cyt, cofactor: "Mg²⁺", kegg: "map00561" },
    { from: "g3p_s", to: "dhap_s", group: "lipid", mode: "ana", crossType: "carbon", pathway: "Gluconeogenesis", name: "Glycerol-3-P dehydrogenase", code: "GPDH", eq: "Glycerol 3-P + NAD⁺ ⇌ DHAP + NADH + H⁺", where: cyt, rev: true, kegg: "map00561" },
    { from: "dhap_s", to: "fbp_s", input: "gap_s", group: "carb", mode: "ana", pathway: "Gluconeogenesis", name: "Fructose-bisphosphate aldolase", code: "FBA", eq: "DHAP + GAP ⇌ fructose 1,6-bisphosphate", where: cyt, rev: true, kegg: "map00010" },
    { from: "fbp_s", to: "f6p_s", group: "carb", mode: "ana", pathway: "Gluconeogenesis", name: "Cytosolic fructose-1,6-bisphosphatase", code: "cFBPase", eq: "Fructose 1,6-BP + H₂O → fructose 6-P + Pᵢ", where: cyt, cofactor: "Mg²⁺", kegg: "map00010" },
    { from: "f6p_s", to: "udpg_s", group: "carb", mode: "ana", multi: true, pathway: "Sucrose synthesis", name: "PGI, PGM & UDP-glucose pyrophosphorylase", code: "PGI / UGPase", eq: "Fructose 6-P + UTP ⇌ UDP-glucose + PPᵢ", where: cyt, rev: true, steps: ["Glucose-6-P isomerase: F6P ⇌ G6P", "Phosphoglucomutase: G6P ⇌ G1P", "UGPase: G1P + UTP ⇌ UDP-glucose + PPᵢ"], kegg: "map00500" },
    { from: "udpg_s", to: "suc6p_s", links: ["f6p_s"], group: "carb", mode: "ana", pathway: "Sucrose synthesis", name: "Sucrose-phosphate synthase", code: "SPS", eq: "UDP-glucose + fructose 6-P → sucrose 6'-P + UDP", where: cyt, kegg: "map00500" },
    { from: "suc6p_s", to: "suc_s", group: "carb", mode: "ana", pathway: "Sucrose synthesis", name: "Sucrose-phosphate phosphatase", code: "SPP", eq: "Sucrose 6'-P + H₂O → sucrose + Pᵢ", where: cyt, kegg: "map00500" }
  ];

  expandOilseed(sNodes,sReactions,{glyox,cyt,mitoM});
  expandPlantRespiratoryChain(sNodes,sReactions,"qh2_s","atp_s","seed",[
    [15.0,-9.25],[15.85,-6.2],[16.95,-7.38],[18.05,-9.58]
  ]);
  for(const r of sReactions) if(/Glyoxylate|Glyoxysomal|Lipid body|Mitochondrial relay/.test(r.pathway)) r.textbook=plantTextbook.glyoxysome;

  const seedMitoComplexes = [
    { code: "Complex I",    label: "I",   x: 9.8,  y: -8.3, kind: "L",     hPump: "4H⁺", hDir: "down", fill: "#dfd9f3", stroke: "#7868ad" },
    { code: "Complex II",   label: "II",  x: 11.22, y: -8.3, kind: "peri",  hPump: null,  hDir: null,   fill: "#d8e4f5", stroke: "#5d7ead" },
    { code: "Complex III", label: "III", x: 13.26, y: -8.3, kind: "dimer", hPump: "4H⁺", hDir: "down", fill: "#dfd9f3", stroke: "#7868ad" },
    { code: "Complex IV", label: "IV",  x: 16.2,y: -8.3, kind: "trans", hPump: "2H⁺", hDir: "down", fill: "#dfd9f3", stroke: "#7868ad" },
    { code: "ATP synthase", label: "V",   x: 18.25,y: -8.26, kind: "atp",   hPump: "H⁺",  hDir: "up",   fill: "#d6efe6", stroke: "#468f7c" }
  ];

  const sAnatomy = {
    oleosome:   { name: "Lipid body", position: [-12.2, 11.0, 0], anchor: [-12.2, 11.0, 0], color: "#c98f36", text: "Monolayer-bound oil droplet storing triacylglycerol reserves (up to 40–60% of dry weight in oilseeds) mobilized during dark germination." },
    glyoxysome: { name: "Glyoxysome", position: [5.4, 11.1, 0], anchor: [5.4, 11.1, 0], color: "#c48447", text: "Specialized peroxisome of germinating oilseeds housing fatty acid β-oxidation (ACX/CAT), isocitrate lyase (ICL), and malate synthase (MLS). Converts into a leaf peroxisome once the cotyledon reaches light." },
    mitoSeed:   { name: "Mitochondrion", position: [17.7, -3.2, 0], anchor: [16.7, -3.2, 0], color: "#9e7c6b", text: "Converts glyoxysome-exported succinate into malate (via Complex II and fumarase) and generates ATP via OXPHOS to power cytosolic gluconeogenesis." },
    cytosol:    { name: "Cytosol", position: [-5.6, -4.4, 0], anchor: [-5.6, -4.4, 0], color: "#5d8784", text: "Converts exported malate and glycerol into sucrose via ATP-dependent PEPCK, gluconeogenesis, and SPS/SPP to nourish the growing embryo." }
  };

  const sZones = [
    { title: "Gluconeogenesis & Sucrose synthesis", color: "#79b6b0", rect: [-15.8, -9.4, 2.8, 0.8], fill: true, bottomLabel: true },
    { title: "β-Oxidation", color: "#dca17e", rect: [-4.6, 4.2, 4.4, 10.6], fill: false, small: true },
    { title: "Glyoxylate cycle", color: "#819ac5", rect: [5.2, 2.8, 16.0, 10.8], fill: false, small: true, bottomLabel: true }
  ];

  const sCaptions = [];

  const sControls = [
    { src: "suc_s", label: "Sucrose / Light", target: "ICL", sign: -1, kind: "Transcriptional", arc: 0.30, source: "glyoxylate", text: "Once the seedling reaches light and begins photosynthesis, sucrose and light signals strongly repress isocitrate lyase transcription as glyoxysomes remodel into leaf peroxisomes." },
    { src: "suc_s", label: "Sucrose / Light", target: "MLS", sign: -1, kind: "Transcriptional", arc: -0.24, source: "glyoxylate", text: "Malate synthase is coordinately induced during dark oil mobilization and turned off during cotyledon greening." },
    { src: "pep_s", label: "PEP", target: "ICL", sign: -1, kind: "Allosteric", arc: -0.22, source: "lehninger", text: "Accumulating cytosolic/gluconeogenic PEP feedback-inhibits isocitrate lyase, matching glyoxylate cycle output to gluconeogenic demand." },
    { src: null, label: "Gibberellin (GA)", target: "SDP1", sign: 1, kind: "Developmental", source: "glyoxylate", text: "Germination signals (gibberellin, falling abscisic acid) induce SDP1 triacylglycerol lipase and glyoxysomal β-oxidation enzymes." },
    { src: null, label: "ATP / ADP", target: "PEPCK", sign: 1, kind: "Substrate / covalent", source: "glyoxylate", text: "Plant PEPCK uses ATP (from mitochondrial OXPHOS) and is regulated by reversible phosphorylation to control carbon entry into gluconeogenesis." }
  ];

  const sHormones = {
    germination: {
      name: "Germination (Dark)",
      family: "Developmental stage",
      description: "Underground in darkness, oilseeds rapidly convert stored triacylglycerol into sucrose via glyoxysomal β-oxidation, the glyoxylate cycle (ICL & MLS), mitochondrial succinate→malate relay, and cytosolic PEPCK.",
      effects: {
        "SDP1":        rule(1, "hours", "Germination activates SDP1 lipase on lipid droplets, releasing fatty acids and glycerol.", "glyoxylate"),
        "ACX":   rule(1, "hours", "High glyoxysomal acyl-CoA oxidase and catalase flux breaks fatty acids down to acetyl-CoA.", "glyoxylate"),
        "ICL":         rule(1, "hours", "Isocitrate lyase is strongly induced to bypass TCA CO₂ loss and export succinate.", "glyoxylate"),
        "MLS":         rule(1, "hours", "Malate synthase condenses glyoxylate with acetyl-CoA to sustain net 4-carbon synthesis.", "glyoxylate"),
        "PEPCK":       rule(1, "hours", "Cytosolic PEPCK channels malate-derived OAA into gluconeogenesis for sucrose export.", "glyoxylate"),
        "ATP synthase":rule(1, "minutes", "Mitochondrial OXPHOS supplies ATP required by PEPCK, PGK and UGPase in darkness.", "lehninger")
      }
    },
    greening: {
      name: "Greening (Light)",
      family: "Developmental stage",
      description: "Upon emerging into sunlight, cotyledons transition from heterotrophic oil mobilization to photoautotrophic leaves: glyoxysomal ICL/MLS are degraded and replaced by photorespiratory enzymes.",
      effects: {
        "SDP1":      rule(-1, "hours", "Triacylglycerol stores are depleted and lipase expression declines.", "glyoxylate"),
        "ACX": rule(-1, "hours", "Glyoxysomal β-oxidation downregulates as lipid reserves are exhausted.", "glyoxylate"),
        "ICL":       rule(-1, "hours", "Light and photosynthetic sugars repress ICL; glyoxysomes transform into leaf peroxisomes.", "glyoxylate"),
        "MLS":       rule(-1, "hours", "Malate synthase is repressed and cleared as the cotyledon switches to Calvin cycle fixation.", "glyoxylate"),
        "PEPCK":     rule(-1, "hours", "Gluconeogenesis from fat shuts down once chloroplasts begin exporting triose phosphates.", "glyoxylate")
      }
    }
  };

  const sGuide = [
    ["Why plants can turn fat into sugar", "Animals lose 2 CO₂ in the TCA cycle, preventing net glucose synthesis from acetyl-CoA. Glyoxysomes bypass both steps via ICL and MLS.", "ICL"],
    ["Oil droplet mobilization (SDP1)", "Triacylglycerol lipase releases fatty acids (to glyoxysome) and glycerol (to cytosolic GK → DHAP).", "SDP1"],
    ["Storage proteins can feed sugar synthesis", "Aspartate illustrates how glucogenic amino acids supply oxaloacetate during seed germination.", "AST (seed)"],
    ["Glyoxysomal β-oxidation makes H₂O₂", "Acyl-CoA oxidase passes electrons directly to O₂ → H₂O₂ (detoxified by catalase) instead of mitochondrial ETF-QO.", "ACX"],
    ["Malate synthase completes the bypass", "Condenses glyoxylate with a second acetyl-CoA so 2 Acetyl-CoA yield 1 net 4-carbon Succinate.", "MLS"],
    ["Mitochondrial Succinate → Malate bridge", "Glyoxysomes lack succinate dehydrogenase and fumarase, so succinate must visit the mitochondrion to become malate.", "Complex II"],
    ["Cytosolic PEPCK & Sucrose export", "Plant ATP-dependent PEPCK converts malate-derived OAA into PEP, driving gluconeogenesis up to phloem sucrose.", "PEPCK"]
  ];

  const sPathwayCatalog = [
    ["Lipid", "Lipid body & β-oxidation", r => /Lipid|β-oxidation/i.test(r.pathway || "")],
    ["Glyoxylate", "Glyoxylate cycle (ICL / MLS)", r => /Glyoxylate/i.test(r.pathway || "")],
    ["Mito", "Mitochondrial relay & OXPHOS", r => /Mitochondrial/i.test(r.pathway || "")],
    ["GNG", "Gluconeogenesis & Sucrose", r => /Gluconeogenesis|Sucrose/i.test(r.pathway || "")],
    ["Protein", "Storage protein mobilization", r => r.pathway==="Storage protein mobilization"]
  ];

  function drawSeedOrganelles() {
    const scale = mapFrame().scale * camera.zoom;
    drawZones(false);
    ctx.save();
    ctx.lineJoin = "round"; ctx.lineCap = "round";

    // 1. Lipid Droplet / Oleosome (warm golden monolayer oval, x: -15.8..-8.0, y: 5.4..11.4)
    const lbA = project([-15.8, 11.4]), lbB = project([-8.0, 5.4]);
    roundedMembrane(lbA,lbB,"oil",scale*2.4,Math.max(2.1,scale*.16));

    organicEnvelope(project([-16.0,4.4]),project([-12.75,1.73]),"reticulum",Math.max(1.8,scale*.11));

    // 2. Glyoxysome (single-membrane warm amber/peach organelle, x: -5.4..16.8, y: 2.2..11.5)
    const gxA = project([-5.4, 11.5]), gxB = project([16.8, 2.2]);
    organicEnvelope(gxA,gxB,"vesicle",Math.max(2.2,scale*.15));

    // 3. Seed Mitochondrion (double envelope, x: 4.4..16.8, y: -9.5..-1.0)
    const mtOutA = project([4.23,-.76]), mtOutB = project([20.72,-10.35]);
    roundedMembrane(mtOutA,mtOutB,"outer",scale*.95,scale*.21);

    const mtInA = project([4.9, -1.55]), mtInB = project([20.05, -8.3]);
    matrixRim(mtInA,mtInB,scale);

    ctx.fillStyle = "#8a7568"; ctx.font = `italic ${clamp(scale * 0.17, 9, 12.5)}px Arial`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const imsLbl = project([7.0, -8.95]); mapCaption("Intermembrane space", imsLbl.x, imsLbl.y, clamp(scale*.18,9,13));

    ctx.restore();
    drawZones(true);

    drawMembraneProteins(seedMitoComplexes,["energy","core"],.75);
  }

  return {
    id: "plantSeed",
    title: "Germinating Oilseed Cell",
    panelTitle: "Stage",
    panelContext: "Oilseed cotyledon · compare germination stages",
    panelEmptyText: "Choose a developmental stage to highlight oil-to-sucrose control points.",
    panelHelp: "h: transcriptional induction / repression.<br>Glyoxysomes convert stored triacylglycerol into net sucrose via ICL and MLS.",
    mapKeyHtml: '<span><strong>→</strong> Forward</span><span><strong>⇌</strong> Reversible</span><span><strong>┄&gt;</strong> Membrane transport</span><span><strong>─·─&gt;</strong> Multiple steps</span><span><strong>⇒</strong> Electron flow</span><span><strong>···</strong> Co-substrate / product</span></div><p>Drag to pan · Scroll to zoom · Click any metabolite, enzyme, or organelle</p><p>Germinating oilseed cell spanning Lipid body, Glyoxysome (β-oxidation &amp; Glyoxylate cycle), Mitochondrion and Cytosol (gluconeogenesis to sucrose).</p>',
    groupLabels: { core: "Glyoxylate & TCA", carb: "Gluconeogenesis & Sucrose", lipid: "Lipid & β-oxidation", amino: "Storage protein", energy: "OXPHOS & H₂O₂" },
    nodes: sNodes,
    reactions: sReactions,
    anatomy: {...sAnatomy,seedVacuole:{name:"Protein storage vacuole",position:[-15,4.54,0],anchor:[-15,3.5,0],
      color:"#8976a3",text:"Storage proteins mobilized during germination supply amino acids for growth and gluconeogenesis."}},
    zones: sZones,
    pathwayCaptions: sCaptions,
    controls: sControls,
    hormones: sHormones,
    guide: sGuide,
    pathwayCatalog: sPathwayCatalog,
    drawOrganelle: drawSeedOrganelles,
    boundsExtras: () => [[-16.0, -12.0], [21, 11.7]]
  };
})();

// ===== Scene: Human Skeletal Myocyte (GLUT4 · PCr/CKM · PYGM · G3P Shuttle · SCOT · Cori & Ala) =====
Object.assign(regulationSources, {
  muscleGlut4: { url: "https://pubmed.ncbi.nlm.nih.gov/22617471/", label: "Leto & Saltiel, 2012 (Nat. Rev. Mol. Cell Biol.)", context: "Review of insulin-stimulated GLUT4 vesicle translocation to the skeletal muscle sarcolemma." },
  muscleAmpk:  { url: "https://pubmed.ncbi.nlm.nih.gov/23899560/", label: "Richter & Hargreaves, 2013 (Physiol. Rev.)", context: "Review of contraction, Ca²⁺ and AMPK signaling activating GLUT4 uptake and fatty acid oxidation in skeletal muscle." },
  musclePygl:  { url: "https://pubmed.ncbi.nlm.nih.gov/10873856/", label: "Oikonomakos et al., 2000 (Structure)", context: "Structural basis of AMP allosteric activation of muscle glycogen phosphorylase b (PYGM)." },
  muscleCkm:   { url: "https://pubmed.ncbi.nlm.nih.gov/26481241/", label: "Wallimann, 2015 (J. Muscle Res. Cell Motil.)", context: "Review of the creatine kinase / phosphocreatine energy buffer and mitochondrial reticulum in skeletal muscle." },
  muscleAla:   { url: "https://pubmed.ncbi.nlm.nih.gov/4567003/",  label: "Felig, 1973 (Metabolism)", context: "Classic description of the muscle-to-liver glucose–alanine cycle coupling BCAA transamination to hepatic gluconeogenesis." },
  muscleScot:  { url: "https://pubmed.ncbi.nlm.nih.gov/23420214/", label: "Shafqat et al., 2013 (J. Inherit. Metab. Dis.)", context: "Structural and biochemical analysis of SCOT (OXCT1), the extrahepatic ketone-body utilization enzyme absent in liver." }
});

Object.assign(moleculeForNode, {
  glc_b: "glc", glc_m: "glc", g6p_m: "g6p", g1p_m: "g1p", glyc_m: "glycogen",
  f6p_m: "f6p", fbp_m: "fbp", dhap_m: "dhap", gap_m: "gap", pep_m: "pep", pyr_mc: "pyr",
  g3p_m: "g3p", lac_m: "lac", lac_b: "lac", ala_m: "ala", ala_b: "ala",
  leu_m: "leu", glu_m: "glu", kic_m: "kic",
  pcr_m: "pcr", cr_m: "cr", atp_mc: "atp", adp_mc: "adp", amp_mc: "amp",
  fa_b: "pal", acyl_mc: "acylCoA", acyl_mm: "acylCoA",
  kb_b: "bhb", acac_mm: "acac", aacoa_mm: "aacoa",
  pyr_mm: "pyr", acoa_mm: "acoa", cit_mm: "citrate", akg_mm: "akg", scoa_mm: "scoa",
  succ_mm: "succ", mal_mm: "mal", oaa_mm: "oaa", nadh_mm: "nadh", qh2_mm: "qh2", atp_mm: "atp"
});

const MUSCLE_SCENE = (function () {
  const blood = "Bloodstream (capillary)";
  const cyt = "Sarcoplasm (cytosol)";
  const sr = "Sarcoplasmic reticulum";
  const mitoM = "Mitochondrial matrix";
  const mitoImm = "Inner mitochondrial membrane";

  const mNodes = {
    // --- Bloodstream (Left Capillary) ---
    glc_b:   { name: "D-Glucose", label: "Glucose (blood)", group: "carb", position: [-15.2, 9.2, 0], location: blood, anchor: true },
    lac_b:   { name: "L-Lactate", label: "Lactate (blood)", group: "carb", position: [-15.2, -2.0, 0], location: blood, anchor: true, info: "Exported during vigorous anaerobic contraction and recycled back to glucose by the liver (Cori cycle)." },
    ala_b:   { name: "L-Alanine", label: "Alanine (blood)", group: "amino", position: [-15.2, -4.6, 0], location: blood, anchor: true, info: "Carries amino nitrogen from muscle BCAA breakdown safely to the liver for the urea cycle and gluconeogenesis (Glucose–Alanine cycle)." },
    fa_b:    { name: "Fatty acids", label: "Fatty acids (blood)", group: "lipid", position: [-15.2, -7.2, 0], location: blood, anchor: true },
    kb_b:    { name: "β-Hydroxybutyrate", label: "Ketones (blood)", group: "lipid", position: [-15.2, -9.2, 0], location: blood, anchor: true, info: "Liver-exported ketone bodies serve as a major extrahepatic oxidative fuel for resting and endurance muscle during fasting." },

    // --- Sarcoplasm: Glycogen (No G6PC1!) & Glycolysis ---
    glc_m:   { name: "D-Glucose", label: "Glucose", group: "carb", position: [-11.4, 9.2, 0], location: cyt },
    g6p_m:   { name: "D-Glucose 6-phosphate", label: "Glucose 6-P", group: "carb", position: [-8.2, 9.2, 0], location: cyt, anchor: true, info: "Trapped permanently inside the myocyte: skeletal muscle lacks glucose-6-phosphatase (G6PC1) and never exports free glucose to blood." },
    g1p_m:   { name: "α-D-Glucose 1-phosphate", label: "Glucose 1-P", group: "carb", position: [-8.2, 11.0, 0], location: cyt },
    glyc_m:  { name: "Glycogen", label: "Muscle glycogen", group: "carb", position: [-4.2, 11.0, 0], location: cyt, anchor: true, info: "Largest glycogen reservoir in the body (~400 g), dedicated strictly to powering local muscle contraction." },
    f6p_m:   { name: "D-Fructose 6-phosphate", label: "Fructose 6-P", group: "carb", position: [-8.2, 6.8, 0], location: cyt },
    fbp_m:   { name: "D-Fructose 1,6-bisphosphate", label: "Fructose 1,6-BP", group: "carb", position: [-8.2, 4.4, 0], location: cyt },
    dhap_m:  { name: "Dihydroxyacetone phosphate", label: "DHAP", group: "carb", position: [-4.8, 3.2, 0], location: cyt, anchor: true },
    g3p_m:   { name: "sn-Glycerol 3-phosphate", label: "Glycerol 3-P", group: "energy", position: [-1.4, 3.2, 0], location: cyt, anchor: true, info: "Carrier of the fast, irreversible glycerol 3-phosphate NADH shuttle characteristic of skeletal muscle (delivers electrons to Complex II/Q at 1.5 ATP per NADH)." },
    gap_m:   { name: "D-Glyceraldehyde 3-phosphate", label: "GAP", group: "carb", position: [-8.2, 1.8, 0], location: cyt },
    pep_m:   { name: "Phosphoenolpyruvate", label: "PEP", group: "carb", position: [-8.2, -0.4, 0], location: cyt },
    pyr_mc:  { name: "Pyruvate", label: "Pyruvate (cytosol)", group: "carb", position: [-8.2, -2.6, 0], location: cyt, anchor: true },
    lac_m:   { name: "L-Lactate", label: "Lactate", group: "carb", position: [-11.6, -2.0, 0], location: cyt },
    ala_m:   { name: "L-Alanine", label: "Alanine", group: "amino", position: [-11.6, -4.6, 0], location: cyt },

    // --- BCAA Transamination ---
    leu_m:   { name: "Branched-chain amino acids (leucine shown)", label: "BCAAs", group: "amino", position: [5.25, -0.23, 0], location: mitoM, anchor: true, info: "Muscle is a major site of transamination of leucine, isoleucine and valine. Hepatocytes have little BCAT activity." },
    glu_m:   { name: "L-Glutamate", label: "Glutamate", group: "amino", position: [2.7, -1.26, 0], location: mitoM, info: "Glutamate collects amino nitrogen in the matrix. The link to cytosolic ALT1 summarizes transfer of amino nitrogen between compartments." },
    kic_m:   { name: "α-Ketoisocaproate", label: "KIC (Leu)", group: "amino", position: [7.85, -1.0, 0], location: mitoM, info: "α-Ketoisocaproate (KIC) is the branched-chain keto acid derived from leucine." },

    // --- Contractile Engine, Phosphocreatine Buffer & SR Ca2+ ---
    pcr_m:   { name: "Phosphocreatine", label: "Phosphocreatine", group: "energy", position: [1.0, 10.6, 0], location: cyt, anchor: true, info: "High-energy phosphoryl reservoir (ΔG°′ = −43 kJ/mol) that regenerates ATP within milliseconds during maximal sprint onset." },
    cr_m:    { name: "Creatine", label: "Creatine", group: "energy", position: [5.4, 10.6, 0], location: cyt, anchor: true },
    atp_mc:  { name: "ATP", label: "ATP (myofibril)", group: "energy", position: [3.2, 8.4, 0], location: cyt, anchor: true },
    adp_mc:  { name: "ADP", label: "ADP", group: "energy", position: [7.6, 8.4, 0], location: cyt },
    amp_mc:  { name: "AMP", label: "AMP", group: "energy", position: [9.8, 10.6, 0], location: cyt, anchor: true, info: "Produced by adenylate kinase (AK1) during intense work; amplifies energy-drop signals to activate PYGM, PFKM, and AMPK." },
    ca_sr:   { name: "Calcium ion (Ca²⁺)", label: "Ca²⁺ (SR release)", group: "energy", position: [14.4, 9.4, 0], location: sr, anchor: true, desc: "Action potentials trigger Ca²⁺ release from the sarcoplasmic reticulum, simultaneously initiating actin–myosin cross-bridge cycling and activating phosphorylase kinase (PYGM) and mitochondrial dehydrogenases (PDH, IDH3, OGDH)." },

    // --- Fatty Acid Activation ---
    acyl_mc: { name: "Fatty acyl-CoA", label: "Acyl-CoA (cytosol)", group: "lipid", position: [-8.0, -7.2, 0], location: cyt },

    // --- Muscle Mitochondrion ---
    pyr_mm:  { name: "Pyruvate", label: "Pyruvate (matrix)", group: "carb", position: [2.8, 1.0, 0], location: mitoM },
    acoa_mm: { name: "Acetyl-CoA", label: "Acetyl-CoA", group: "core", position: [5.8, 3.0, 0], location: mitoM, anchor: true, info: "Convergent oxidative hub uniting glucose (PDH), fatty acids (β-oxidation), and ketone bodies (SCOT)." },
    cit_mm:  { name: "Citrate", label: "Citrate", group: "core", position: [9.8, 3.2, 0], location: mitoM, anchor: true },
    akg_mm:  { name: "α-Ketoglutarate", label: "α-KG", group: "core", position: [14.2, 2.4, 0], location: mitoM },
    scoa_mm: { name: "Succinyl-CoA", label: "Succinyl-CoA", group: "core", position: [15.4, -0.4, 0], location: mitoM, anchor: true },
    succ_mm: { name: "Succinate", label: "Succinate", group: "core", position: [13.2, -2.8, 0], location: mitoM },
    mal_mm:  { name: "L-Malate", label: "L-Malate", group: "core", position: [9.8, -2.0, 0], location: mitoM },
    oaa_mm:  { name: "Oxaloacetate", label: "Oxaloacetate", group: "core", position: [9.2, 0.6, 0], location: mitoM },
    acyl_mm: { name: "Fatty acyl-CoA", label: "Acyl-CoA (matrix)", group: "lipid", position: [3.4, -3.1, 0], location: mitoM, anchor: true },
    acac_mm: { name: "Acetoacetate", label: "Acetoacetate", group: "lipid", position: [3.2, -6.2, 0], location: mitoM, anchor: true },
    aacoa_mm:{ name: "Acetoacetyl-CoA", label: "Acetoacetyl-CoA", group: "lipid", position: [6.4, -5.0, 0], location: mitoM },
    nadh_mm: { name: "NADH", label: "NADH (matrix)", group: "energy", position: [8.4, -6.6, 0], location: mitoM, anchor: true },
    qh2_mm:  { name: "Ubiquinol", label: "QH₂", group: "energy", position: [11.7, -8.2, 0], location: mitoImm },
    atp_mm:  { name: "ATP", label: "ATP (matrix)", group: "energy", position: [16.0, -5.8, 0], location: mitoM, anchor: true }
  };

  const mReactions = [
    // --- Glucose Uptake, Glycogen (Self-Use) & Burst Glycolysis ---
    { from: "glc_b", to: "glc_m", group: "carb", mode: "amph", transport: true, pathway: "Glucose uptake & Glycogen", name: "GLUT4 glucose transporter", code: "GLUT4", eq: "D-Glucose (blood) ⇌ D-glucose (sarcoplasm)", where: "Sarcolemma", rev: true, note: "Unlike hepatic GLUT2 (always present), muscle GLUT4 is stored in intracellular vesicles and translocated to the membrane by Insulin (PI3K–Akt) or Contraction (AMPK / Ca²⁺).", kegg: "hsa04910" },
    { from: "glc_m", to: "g6p_m", group: "carb", mode: "cat", pathway: "Glycolysis", name: "Hexokinase II", code: "HK2", eq: "D-Glucose + ATP → glucose 6-P + ADP", where: cyt, cofactor: "Mg²⁺", note: "Low Kₘ (~0.1 mM) traps glucose efficiently; product-inhibited by G6P (contrast with liver GCK).", ref: "70171" },
    { from: "g6p_m", to: "g1p_m", group: "carb", mode: "amph", pathway: "Glucose uptake & Glycogen", name: "Phosphoglucomutase", code: "PGM1", eq: "Glucose 6-P ⇌ glucose 1-P", where: cyt, cofactor: "Mg²⁺", rev: true, ref: "70221" },
    { from: "g1p_m", to: "glyc_m", group: "carb", mode: "ana", multi: true, bend: 0.25, pathway: "Glucose uptake & Glycogen", name: "UDP-glucose pyrophosphorylase & Muscle glycogen synthase", code: "GYS1", eq: "Glucose 1-P + UTP + (Glc)ₙ → (Glc)ₙ₊₁ + UDP + PPᵢ", where: cyt, steps: ["UGP2: Glucose 1-P + UTP → UDP-glucose + PPᵢ", "GYS1 (muscle isoform): transfers glucose to glycogen α-1,4 chain"], ref: "3322077" },
    { from: "glyc_m", to: "g1p_m", group: "carb", mode: "cat", bend: 0.25, pathway: "Glucose uptake & Glycogen", name: "Muscle glycogen phosphorylase", code: "PYGM", eq: "(Glycogen)ₙ + Pᵢ → glucose 1-P + (glycogen)ₙ₋₁", where: cyt, cofactor: "PLP", note: "Major contrast with liver PYGL: muscle PYGM is strongly activated by AMP (even in the unphosphorylated b state) and Ca²⁺ (via phosphorylase kinase), and is NOT inhibited by glucose.", ref: "70221" },
    { from: "g6p_m", to: "f6p_m", group: "carb", mode: "amph", pathway: "Glycolysis", name: "Glucose-6-phosphate isomerase", code: "GPI", eq: "Glucose 6-P ⇌ fructose 6-P", where: cyt, rev: true, ref: "70268" },
    { from: "f6p_m", to: "fbp_m", group: "carb", mode: "cat", pathway: "Glycolysis", name: "Phosphofructokinase-1 (muscle)", code: "PFKM", eq: "Fructose 6-P + ATP → fructose 1,6-BP + ADP", where: cyt, cofactor: "Mg²⁺", note: "Pace-setter of burst glycolysis: activated by rising AMP, ADP and F2,6BP during contraction; inhibited by ATP and citrate at rest.", ref: "70268" },
    { from: "fbp_m", to: "gap_m", output: "dhap_m", group: "carb", mode: "cat", pathway: "Glycolysis", name: "Aldolase A & Triose-P isomerase", code: "ALDOA / TPI", eq: "Fructose 1,6-BP ⇌ GAP + DHAP (⇌ 2 GAP)", where: cyt, rev: true, ref: "70268" },
    { from: "gap_m", to: "pep_m", group: "carb", mode: "cat", multi: true, pathway: "Glycolysis", name: "Payoff glycolysis (GAPDH → ENO)", code: "GAPDH / ENO", eq: "GAP + NAD⁺ + ADP + Pᵢ ⇌ PEP + NADH + ATP + H₂O", where: cyt, rev: true, steps: ["GAPDH: GAP + NAD⁺ + Pᵢ ⇌ 1,3-BPG + NADH", "PGK1: 1,3-BPG + ADP ⇌ 3-PG + ATP", "PGAM2 & ENO3: 3-PG ⇌ 2-PG ⇌ PEP"], ref: "70268" },
    { from: "pep_m", to: "pyr_mc", group: "carb", mode: "cat", pathway: "Glycolysis", name: "Muscle pyruvate kinase (PKM1)", code: "PKM1", eq: "PEP + ADP → pyruvate + ATP", where: cyt, cofactor: "Mg²⁺, K⁺", note: "Constitutively active tetramer (not phosphorylated/inhibited by PKA like hepatic PKLR!).", ref: "70268" },

    // --- Glycerol 3-Phosphate NADH Shuttle ---
    { from: "dhap_m", to: "g3p_m", group: "energy", mode: "cat", crossType: "redox", pathway: "Glycerol 3-P shuttle", name: "Cytosolic glycerol-3-P dehydrogenase", code: "cGPD1", eq: "DHAP + NADH + H⁺ ⇌ sn-glycerol 3-P + NAD⁺", where: cyt, cofactor: "NADH", rev: true, note: "Rapidly regenerates cytosolic NAD⁺ during high glycolytic flux.", kegg: "hsa00564" },
    { from: "g3p_m", to: "qh2_mm", group: "energy", mode: "cat", crossType: "redox", electron: true, bend: -0.22, pathway: "Glycerol 3-P shuttle", name: "Mitochondrial glycerol-3-P dehydrogenase", code: "mGPD2", eq: "Glycerol 3-P + Q → DHAP + QH₂", where: mitoImm, cofactor: "FAD", note: "Irreversibly delivers cytosolic NADH electrons directly to ubiquinone (bypassing Complex I → 1.5 ATP/NADH; contrasts with hepatic malate–aspartate shuttle).", kegg: "hsa00564" },

    // --- Cori Cycle & Glucose-Alanine Cycle ---
    { from: "pyr_mc", to: "lac_m", group: "carb", mode: "cat", pathway: "Cori cycle", name: "Lactate dehydrogenase A (M₄)", code: "LDHA", eq: "Pyruvate + NADH + H⁺ ⇌ L-lactate + NAD⁺", where: cyt, cofactor: "NADH", rev: true, note: "M₄ muscle isozyme favors pyruvate reduction during anaerobic sprinting to keep GAPDH supplied with NAD⁺.", ref: "70268" },
    { from: "lac_m", to: "lac_b", group: "carb", mode: "cat", transport: true, pathway: "Cori cycle", name: "Monocarboxylate transporter 4", code: "MCT4", eq: "L-Lactate + H⁺ (cytosol) → L-lactate + H⁺ (blood)", where: "Sarcolemma", note: "Exports anaerobic lactate to the bloodstream for hepatic gluconeogenesis (Cori cycle)." },
    { from: "leu_m", to: "glu_m", output: "kic_m", group: "amino", mode: "cat", crossType: "nitrogen", pathway: "Glucose–Alanine cycle", name: "Mitochondrial branched-chain aminotransferase", code: "BCAT2", eq: "L-Leucine (BCAA) + α-KG ⇌ α-ketoisocaproate + L-glutamate", where: mitoM, cofactor: "PLP", rev: true, note: "In the muscle mitochondrial matrix, BCAT2 transfers nitrogen to α-ketoglutarate. Leucine is shown as the example. The resulting keto acid can be oxidized locally or released for use by other tissues." },
    { from: "pyr_mc", to: "ala_m", input: "glu_m", group: "amino", mode: "cat", crossType: "nitrogen", pathway: "Glucose–Alanine cycle", name: "Alanine aminotransferase", code: "ALT1", eq: "Pyruvate + L-glutamate ⇌ L-alanine + α-KG", where: cyt, cofactor: "PLP", rev: true, note: "Cytosolic ALT1 transfers nitrogen from glutamate to pyruvate to form alanine. The dotted link summarizes intercompartmental nitrogen transfer. The mitochondrial and cytosolic glutamate pools are distinct." },
    { from: "ala_m", to: "ala_b", group: "amino", mode: "cat", transport: true, pathway: "Glucose–Alanine cycle", name: "Alanine export to bloodstream", code: "Ala export", eq: "L-Alanine (cytosol) → L-alanine (blood → liver)", where: "Sarcolemma" },

    // --- Phosphocreatine Buffer, Myosin ATPase & Adenylate Kinase ---
    { from: "pcr_m", to: "cr_m", output: "atp_mc", group: "energy", mode: "cat", pathway: "Phosphocreatine buffer", name: "Muscle creatine kinase", code: "CKM", eq: "Phosphocreatine + ADP + H⁺ ⇌ creatine + ATP", where: cyt, cofactor: "Mg²⁺", rev: true, note: "Instantaneous ATP buffer sustaining maximal contraction for the first ~5–10 seconds before glycolysis peaks; recharged by mitochondrial CK at rest.", kegg: "hsa00330" },
    { from: "atp_mc", to: "adp_mc", group: "energy", mode: "cat", pathway: "Phosphocreatine buffer", name: "Myosin ATPase", code: "Myosin ATPase", eq: "ATP + H₂O → ADP + Pᵢ + mechanical work", where: "Myofibrils", note: "ATP hydrolysis powers cross-bridge cycling. The separate SERCA pump also uses ATP to return Ca²⁺ to the sarcoplasmic reticulum." },
    { from: "adp_mc", to: "amp_mc", group: "energy", mode: "cat", pathway: "Phosphocreatine buffer", name: "Adenylate kinase (myokinase)", code: "AK1", eq: "2 ADP ⇌ ATP + AMP", where: cyt, cofactor: "Mg²⁺", rev: true, note: "Salvages one extra ATP from two ADPs while producing AMP — a sensitive 10-fold amplified alarm signal activating PYGM, PFKM, and AMPK." },

    // --- Fatty Acid & Ketone Utilization (Endurance / Fasting) ---
    { from: "fa_b", to: "acyl_mc", group: "lipid", mode: "cat", transport: true, pathway: "Fatty acid oxidation", name: "CD36 uptake & Acyl-CoA synthetase", code: "CD36 / ACSL1", eq: "Fatty acid (blood) + CoA-SH + ATP → acyl-CoA + AMP + PPᵢ", where: "Sarcolemma / cytosol" },
    { from: "acyl_mc", to: "acyl_mm", group: "lipid", mode: "cat", transport: true, bend: -0.18, pathway: "Fatty acid oxidation",
      name: "Muscle carnitine shuttle", code: "CPT1B", machinery: "CPT1B · CACT · CPT2",
      eq: "Long-chain acyl-CoA (cytosol) → acylcarnitine → acyl-CoA (matrix)",
      readout: "The acyl group crosses the inner membrane as acylcarnitine",
      where: "Outer membrane (CPT1B) and inner membrane (CACT, CPT2)",
      note: "The acyl group crosses the inner membrane on carnitine. The two CoA pools stay separate. Malonyl-CoA inhibits CPT1B at the outer membrane.",
      steps: ["CPT1B on the cytosolic face of the outer membrane transfers the acyl group from CoA to carnitine.",
        "CACT exchanges incoming acylcarnitine for free matrix carnitine across the inner membrane.",
        "CPT2 on the matrix face of the inner membrane transfers the acyl group to matrix CoA, releasing carnitine."] },
    { from: "acyl_mm", to: "acoa_mm", links: ["nadh_mm","qh2_mm"], group: "lipid", mode: "cat", multi: true, pathway: "Fatty acid oxidation", name: "Mitochondrial β-oxidation spiral", code: "β-Oxidation", eq: "Acyl-CoA (Cₙ) + CoA-SH + H₂O + Q + NAD⁺ → acetyl-CoA + acyl-CoA (Cₙ₋₂) + QH₂ + NADH + H⁺", where: mitoM, cofactor:"Enzyme-bound FAD, ETF and ETF–ubiquinone oxidoreductase", note:"One round is shown with electron transfer to ubiquinone (Q). FAD is regenerated.", steps: ["Acyl-CoA dehydrogenase (VLCAD/MCAD) → QH₂ via ETF-QO", "Enoyl-CoA hydratase → L-3-hydroxyacyl-CoA", "3-Hydroxyacyl-CoA dehydrogenase → NADH", "3-Ketoacyl-CoA thiolase → Acetyl-CoA"] },
    { from: "kb_b", to: "acac_mm", group: "lipid", mode: "cat", transport: true, multi: true, bend: -0.12, pathway: "Ketolysis (SCOT)", name: "MCT1 import & β-Hydroxybutyrate DH", code: "MCT1 / BDH1", eq: "β-Hydroxybutyrate (blood) + NAD⁺ → acetoacetate + NADH + H⁺", where: "Sarcolemma (MCT1) and matrix face of the inner mitochondrial membrane (BDH1)", steps: ["MCT1 imports blood β-hydroxybutyrate and acetoacetate", "BDH1 oxidizes β-hydroxybutyrate → acetoacetate + NADH"] },
    { from: "acac_mm", to: "aacoa_mm", links: ["scoa_mm"], group: "lipid", mode: "cat", crossType: "carbon", pathway: "Ketolysis (SCOT)", name: "Succinyl-CoA:3-ketoacid CoA transferase", code: "SCOT (OXCT1)", eq: "Acetoacetate + succinyl-CoA ⇌ acetoacetyl-CoA + succinate", where: mitoM, rev: true, note: "Expressed abundantly in skeletal muscle, heart and brain — but ABSENT in liver (preventing liver from burning the ketones it makes!).", kegg: "hsa00072" },
    { from: "aacoa_mm", to: "acoa_mm", group: "lipid", mode: "cat", pathway: "Ketolysis (SCOT)", name: "Mitochondrial thiolase (ACAT1)", code: "ACAT1", eq: "Acetoacetyl-CoA + CoA-SH ⇌ 2 acetyl-CoA", where: mitoM, rev: true },

    // --- Pyruvate Oxidation, TCA Cycle & OXPHOS ---
    { from: "pyr_mc", to: "pyr_mm", group: "carb", mode: "cat", transport: true, pathway: "TCA & OXPHOS", name: "Mitochondrial pyruvate carrier", code: "MPC1/2", eq: "Pyruvate (cytosol) + H⁺ → pyruvate (matrix) + H⁺", where: mitoImm },
    { from: "pyr_mm", to: "acoa_mm", group: "carb", mode: "cat", pathway: "TCA & OXPHOS", name: "Pyruvate dehydrogenase complex", code: "PDH", eq: "Pyruvate + CoA-SH + NAD⁺ → acetyl-CoA + CO₂ + NADH", where: mitoM, cofactor: "TPP, lipoamide, FAD, NAD⁺, CoA", note: "Ca²⁺ released during contraction activates PDH phosphatase, rapidly switching PDH ON." },
    { from: "acoa_mm", to: "cit_mm", input: "oaa_mm", group: "core", mode: "cat", pathway: "TCA & OXPHOS", name: "Citrate synthase", code: "CS", eq: "Acetyl-CoA + oxaloacetate + H₂O → citrate + CoA-SH", where: mitoM },
    { from: "cit_mm", to: "akg_mm", links: ["nadh_mm"], group: "core", mode: "cat", multi: true, pathway: "TCA & OXPHOS", name: "Aconitase & Isocitrate DH (IDH3)", code: "ACO2 / IDH3", eq: "Citrate + NAD⁺ → α-ketoglutarate + CO₂ + NADH", where: mitoM, steps: ["ACO2: Citrate ⇌ Isocitrate", "IDH3 (Ca²⁺/ADP-activated): Isocitrate + NAD⁺ → α-KG + CO₂ + NADH"] },
    { from: "akg_mm", to: "scoa_mm", links: ["nadh_mm"], group: "core", mode: "cat", pathway: "TCA & OXPHOS", name: "α-Ketoglutarate dehydrogenase", code: "OGDH", eq: "α-KG + CoA-SH + NAD⁺ → succinyl-CoA + CO₂ + NADH", where: mitoM, note: "Directly activated by Ca²⁺ during contraction to match TCA flux to myofibril ATP demand." },
    { from: "scoa_mm", to: "succ_mm", group: "core", mode: "cat", pathway: "TCA & OXPHOS", name: "Succinyl-CoA synthetase", code: "SUCLG", eq: "Succinyl-CoA + GDP/ADP + Pᵢ ⇌ succinate + GTP/ATP + CoA", where: mitoM, rev: true },
    { from: "succ_mm", to: "mal_mm", output: "qh2_mm", group: "core", mode: "cat", multi: true, pathway: "TCA & OXPHOS", name: "Complex II (SDH) & Fumarase", code: "Complex II / FH", eq: "Succinate + Q + H₂O → L-malate + QH₂", where: "Inner mitochondrial membrane (Complex II) and matrix (fumarase)", steps: ["Complex II (SDH): Succinate + Q → Fumarate + QH₂", "Fumarase: Fumarate + H₂O ⇌ L-Malate"] },
    { from: "mal_mm", to: "oaa_mm", links: ["nadh_mm"], group: "core", mode: "cat", pathway: "TCA & OXPHOS", name: "Mitochondrial malate dehydrogenase", code: "MDH2", eq: "L-Malate + NAD⁺ ⇌ oxaloacetate + NADH + H⁺", where: mitoM, rev: true },
    { from: "nadh_mm", to: "qh2_mm", group: "energy", mode: "cat", electron: true, pathway: "TCA & OXPHOS", name: "Complex I (NADH dehydrogenase)", code: "Complex I", eq: "NADH + Q + 5 H⁺(matrix) → NAD⁺ + QH₂ + 4 H⁺(IMS)", where: mitoImm },
    { from: "qh2_mm", to: "atp_mm", group: "energy", mode: "cat", electron: true, multi: true, pathway: "TCA & OXPHOS", name: "Complexes III, IV & F₀F₁ ATP synthase", code: "III / IV / V", eq: "QH₂ + ½ O₂ → Q + H₂O  (III + IV) • Δp drives ATP synthesis (V)", where: mitoImm, note: "One pair of electrons from QH₂ transfers six proton equivalents to the intermembrane space. ATP synthase uses the shared gradient, so there is no fixed one-to-one QH₂ to ATP reaction.", steps: ["Complex III (Cyt bc₁): pumps 4 H⁺ into IMS", "Complex IV (Cyt c oxidase): reduces O₂ → H₂O, pumps 2 H⁺", "F₀F₁ ATP synthase: synthesizes matrix ATP"] },
    { from: "atp_mm", to: "atp_mc", group: "energy", mode: "cat", transport: true, bend: -0.34, pathway: "TCA & OXPHOS", name: "ANT export & Mitochondrial CK shuttle", code: "ANT / mtCK", eq: "ATP (matrix) + ADP (cytosol) → ATP (cytosol) + ADP (matrix)", where: "Inner mitochondrial membrane (ANT) and intermembrane space (mtCK)", note: "ANT exchanges matrix ATP for ADP. Mitochondrial creatine kinase can transfer phosphate from ATP to creatine. Phosphocreatine then diffuses to the myofibrils." }
  ];

  const muscleMitoComplexes = [
    { code: "Complex I",       label: "I",   x: 8.85, y: -8.2, kind: "L",     hPump: "4H⁺", hDir: "down", fill: "#dfd9f3", stroke: "#7868ad" },
    { code: "Complex II / FH", label: "II",  x: 10.8, y: -8.2, kind: "peri",  hPump: null,  hDir: null,   fill: "#d8e4f5", stroke: "#5d7ead" },
    { code: "III / IV / V",    label: "III", x: 12.6, y: -8.2, kind: "dimer", hPump: "4H⁺", hDir: "down", fill: "#dfd9f3", stroke: "#7868ad" },
    { code: "III / IV / V",    label: "IV",  x: 14.25,y: -8.2, kind: "trans", hPump: "2H⁺", hDir: "down", fill: "#dfd9f3", stroke: "#7868ad" },
    { code: "III / IV / V",    label: "V",   x: 15.7, y: -8.2, kind: "atp",   hPump: "H⁺",  hDir: "up",   fill: "#d6efe6", stroke: "#468f7c" }
  ];

  const mAnatomy = {
    blood:     { name: "Capillary lumen", position: [-15.2, 4.0, 0], anchor: [-15.2, 4.0, 0], color: "#c46b6b", text: "Capillary bed supplying glucose (via GLUT4), free fatty acids, and liver ketone bodies while receiving exported lactate (Cori cycle) and alanine (Glucose–Alanine cycle)." },
    sr:        { name: "Sarcoplasmic reticulum", position: [14.4, 11.1, 0], anchor: [14.4, 11.1, 0], color: "#8c72b8", text: "Ca²⁺ storage network wrapping myofibrils. Nerve-triggered Ca²⁺ release couples contraction directly to glycogenolysis (PYGM) and mitochondrial TCA dehydrogenases." },
    mitoMusc:  { name: "Mitochondrion", position: [18.2, -2.0, 0], anchor: [17.2, -2.0, 0], color: "#9e7c6b", text: "Dense mitochondrial network oxidizing pyruvate, fatty acids (CPT1B), ketone bodies (SCOT), and glycerol 3-P shuttle electrons to recharge myofibril ATP and phosphocreatine." },
    sarcolemma:{name:"Sarcolemma",position:[-13.02,2.1,0],anchor:[-12.82,2.1,0],color:"#62837e",
      text:"The muscle cell plasma membrane borders the interstitial space. Glucose enters through GLUT4, and lactate leaves through a monocarboxylate transporter. The capillary is extracellular."},
    sarcoplasm:{ name: "Sarcoplasm", position: [-4.6, 7.6, 0], anchor: [-4.6, 7.6, 0], color: "#5d8784", text: "Lacks G6PC1 and urea cycle; specialized for rapid glycogen breakdown, burst glycolysis, phosphocreatine buffering (CKM), and BCAA transamination." }
  };

  const mZones = [
    { title: "Glycogen & Burst Glycolysis", color: "#79b6b0", rect: [-12.6, -5.8, -0.4, 11.6], fill: true, bottomLabel: true },
    { title: "Contractile Buffer & SR Ca²⁺", color: "#a69acb", rect: [0.2, 6.8, 17.2, 11.6], fill: true, bottomLabel: true }
  ];

  const mCaptions = [];

  const mControls = [
    { src: "amp_mc", label: "AMP", target: "PYGM", sign: 1, kind: "Allosteric", arc: -0.22, source: "musclePygl", text: "Rising AMP binds muscle glycogen phosphorylase b directly, shifting it to the active R state even without hormonal phosphorylation — a signature contrast with liver PYGL." },
    { src: "ca_sr", label: "Ca²⁺ (Contraction)", target: "PYGM", sign: 1, kind: "Covalent (CaM)", arc: -0.26, source: "muscleAmpk", text: "SR Ca²⁺ binds the calmodulin (δ) subunit of phosphorylase kinase, instantaneously linking action potentials to glycogen breakdown." },
    { src: "amp_mc", label: "AMP", target: "PFKM", sign: 1, kind: "Allosteric", arc: 0.24, source: "lehninger", text: "ATP use raises ADP. Adenylate kinase converts two ADP to ATP and AMP. AMP relieves ATP inhibition of PFK-1." },
    { src: "atp_mc", label: "ATP", target: "PFKM", sign:-1, kind:"Allosteric", arc:-0.19, source:"lehninger", text:"ATP acts as the phosphate donor. High ATP also reduces the affinity of muscle PFK-1 for fructose 6-P through a separate inhibitory site." },
    { src: "adp_mc", label: "ADP", target: "PFKM", sign:1, kind:"Allosteric", arc:0.09, source:"lehninger", text:"ADP rises during ATP use and helps counter ATP inhibition of PFK-1." },
    { src:null, label:"Citrate", target:"PFKM", sign:-1, kind:"Allosteric", source:"lehninger", text:"Cytosolic citrate reinforces ATP inhibition of PFK-1. The citrate drawn inside the mitochondrion belongs to a different pool." },
    { src:"g6p_m", label:"Glucose 6-P", target:"GYS1", sign:1, kind:"Allosteric", arc:-0.32, source:"lehninger", text:"Glucose 6-P activates muscle glycogen synthase, connecting glucose availability to storage. It also inhibits hexokinase II." },
    { src: "ca_sr", label: "Ca²⁺", target: "PDH", sign: 1, kind: "Covalent", arc: -0.20, source: "lehninger", text: "Mitochondrial Ca²⁺ activates PDH phosphatase, dephosphorylating and activating PDH to oxidize pyruvate aerobically." },
    { src: "ca_sr", label: "Ca²⁺", target: "OGDH", sign: 1, kind: "Allosteric", arc: 0.28, source: "lehninger", text: "Ca²⁺ lowers the Kₘ of IDH3 and OGDH, synchronizing TCA NADH generation with contraction ATP demand." },
    { src: "amp_mc", label: "AMPK (Exercise)", target: "GLUT4", sign: 1, kind: "Trafficking", arc: -0.24, source: "muscleAmpk", text: "Contraction-activated AMPK promotes insulin-independent GLUT4 translocation so working muscle takes up glucose even when insulin is low." },
    { src: "amp_mc", label: "AMPK (↓ Malonyl-CoA)", target: "CPT1B", sign: 1, kind: "Covalent / Allosteric", arc: 0.28, source: "accAmpk", text: "AMPK phosphorylates and inhibits muscle ACC2, lowering malonyl-CoA and releasing CPT1B to burn fatty acids during endurance exercise." },
    { src: "g6p_m", label: "Glucose 6-P", target: "HK2", sign: -1, kind: "Feedback", arc: 0.42, source: "lehninger", text: "Hexokinase II is feedback-inhibited by its product G6P (unlike hepatic glucokinase), preventing runaway glucose trapping at rest." }
  ];

  const mHormones = {
    restFed: {
      name: "Fed · Rest",
      family: "Physiological states",
      description: "Insulin recruits GLUT4 to the sarcolemma and activates muscle glycogen synthase (GYS1) to replenish glycogen stores; low AMP keeps PYGM and PFKM restrained.",
      effects: {
        "GLUT4": {...rule(1, "minutes", "Insulin–PI3K–Akt signaling triggers GLUT4 vesicle fusion with the sarcolemma.", "muscleGlut4"),readout:"GLUT4 recruitment"},
        "GYS1":  rule(1, "minutes", "Insulin inhibits GSK-3 and activates PP1, stimulating muscle glycogen deposition.", "glycogenIns"),
        "PYGM":  rule(-1, "minutes", "High ATP/low AMP and insulin-driven dephosphorylation keep muscle phosphorylase inactive.", "musclePygl"),
        "CPT1B": rule(-1, "minutes", "Active ACC2 maintains malonyl-CoA, restraining fatty acid import into mitochondria.", "cpt1Mal")
      }
    },
    sprint: {
      name: "Sprint (Epi · Ca²⁺ · AMP)",
      family: "Physiological states",
      description: "Maximal burst contraction: PCr/CKM buffers the first seconds, then Ca²⁺, Epinephrine and AMP drive explosive glycogenolysis and anaerobic glycolysis, exporting lactate via MCT4.",
      effects: {
        "CKM":           rule(1, "minutes", "Phosphocreatine immediately buffers myofibril ATP during the first seconds of sprinting.", "muscleCkm"),
        "Myosin ATPase": rule(1, "minutes", "SR Ca²⁺ release unlocks actin–myosin cross-bridge cycling.", "muscleAmpk"),
        "AK1":           rule(1, "minutes", "Rapid ADP buildup generates AMP via myokinase, amplifying metabolic activation.", "musclePygl"),
        "PYGM":          rule(1, "minutes", "Epinephrine (cAMP–PKA), SR Ca²⁺, and rising AMP synergistically activate muscle glycogen breakdown.", "musclePygl"),
        "PFKM":          rule(1, "minutes", "Rising AMP relieves inhibition by ATP and accelerates muscle glycolysis.", "lehninger"),
        "LDHA":          rule(1, "minutes", "Rapid pyruvate reduction regenerates cytosolic NAD⁺ faster than OXPHOS can keep up.", "lehninger"),
        "MCT4":          rule(1, "minutes", "Exports anaerobic lactate to blood for hepatic Cori cycle recycling.", "lehninger")
      }
    },
    endurance: {
      name: "Exercise · Endurance",
      family: "Physiological states",
      description: "During sustained aerobic exercise, contraction promotes glucose uptake and ATP demand stimulates oxidative metabolism. Fatty acids can make a substantial contribution to fuel use.",
      effects: {
        "GLUT4": {...rule(1, "minutes", "Contraction-activated AMPK recruits GLUT4 independently of insulin.", "muscleAmpk"),readout:"GLUT4 recruitment"},
        "CPT1B":        rule(1, "minutes", "AMPK inhibits ACC2, dropping malonyl-CoA so fatty acids enter mitochondria rapidly.", "accAmpk"),
        "β-Oxidation":  rule(1, "minutes", "Long-chain fatty acids help supply ATP during sustained aerobic exercise.", "muscleAmpk"),
        "III / IV / V": rule(1, "minutes", "ATP use during contraction raises ADP, increasing oxidative phosphorylation.", "muscleCkm")
      }
    }
  };

  const mGuide = [
    ["No G6PC1 — selfish glycogen store", "Unlike liver, skeletal muscle lacks glucose-6-phosphatase; G6P from glycogenolysis stays inside to power contraction.", "PYGM"],
    ["Millisecond Phosphocreatine buffer", "Creatine kinase (CKM) transfers high-energy phosphate from PCr to ADP instantaneously during sprint onset.", "CKM"],
    ["AMP & Ca²⁺ activate muscle PYGM", "Even without phosphorylation, AMP activates PYGM b and SR Ca²⁺ triggers phosphorylase kinase — and glucose does NOT inhibit it.", "AK1"],
    ["GLUT4: Insulin & Exercise control", "Unlike liver GLUT2, muscle GLUT4 requires Insulin (fed) or AMPK/Ca²⁺ (exercise) to enter the sarcolemma.", "GLUT4"],
    ["Glycerol 3-P NADH shuttle", "cGPD1 and mGPD2 rapidly transfer glycolytic NADH electrons straight to ubiquinone (1.5 ATP/NADH, contrasting liver's malate–aspartate shuttle).", "mGPD2"],
    ["Cori cycle (Lactate export)", "During sprinting, LDHA regenerates NAD⁺ and MCT4 exports lactate to blood for liver gluconeogenesis.", "MCT4"],
    ["Glucose–Alanine cycle & BCAAs", "Mitochondrial BCAT2 initiates BCAA breakdown. Cytosolic ALT1 forms alanine for export to the liver.", "BCAT2"],
    ["Ketolysis via SCOT (absent in liver)", "Muscle uses SCOT (OXCT1) to burn liver-made ketone bodies during fasting and endurance work.", "SCOT (OXCT1)"]
  ];

  const mPathwayCatalog = [
    ["Glycogen", "GLUT4, Glycogen & Glycolysis", r => /Glucose uptake|Glycolysis/i.test(r.pathway || "")],
    ["PCr", "Phosphocreatine & Contraction", r => /Phosphocreatine/i.test(r.pathway || "")],
    ["Shuttle", "Glycerol 3-P NADH shuttle", r => /Glycerol/i.test(r.pathway || "")],
    ["CoriAla", "Cori & Glucose–Alanine cycles", r => /Cori|Alanine/i.test(r.pathway || "")],
    ["FatKetone", "Fatty acid & Ketone (SCOT) oxidation", r => /Fatty|Ketolysis/i.test(r.pathway || "")],
    ["OXPHOS", "TCA & OXPHOS", r => /TCA/i.test(r.pathway || "")]
  ];

  function drawMuscleOrganelles() {
    const scale = mapFrame().scale * camera.zoom;
    drawZones(false);
    ctx.save();
    ctx.lineJoin = "round"; ctx.lineCap = "round";

    roundedMembrane(project([-17.25,11.5]),project([-13.72,-10.15]),"blood",scale*.92,scale*.15);

    // Sarcoplasmic reticulum highlight capsule around Ca2+ (x: 12.2..16.6, y: 8.1..10.7)
    const srA = project([12.2, 10.7]), srB = project([16.6, 8.1]);
    roundedMembrane(srA,srB,"reticulum",scale*.94,Math.max(2,scale*.12));

    // Muscle Mitochondrion (double envelope, x: 0.8..17.4, y: -9.6..5.2)
    const mtOutA = project([0.62, 5.5]), mtOutB = project([17.75, -9.6]);
    roundedMembrane(mtOutA,mtOutB,"outer",scale*1.25,scale*.23);

    const mtInA = project([1.4, 4.6]), mtInB = project([16.8, -8.2]);
    matrixRim(mtInA,mtInB,scale);

    ctx.fillStyle = "#8a7568"; ctx.font = `italic ${clamp(scale * 0.17, 9, 12.5)}px Arial`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const imsLbl = project([5.4, -8.95]); mapCaption("Intermembrane space", imsLbl.x, imsLbl.y, clamp(scale*.18,9,13));

    ctx.restore();
    drawZones(true);

    drawMembraneProteins(muscleMitoComplexes,["energy","core"],.75);
  }

  return {
    id: "muscle",
    title: "Human Skeletal Myocyte",
    panelTitle: "Hormones & States",
    panelContext: "Skeletal muscle · hormones and fuel use",
    panelEmptyText: "Choose a hormone or state to see selected changes in muscle fuel use.",
    panelHelp: "Arrow styles show qualitative effects. Contraction and epinephrine mobilize muscle fuel through distinct signals.",
    mapKeyHtml: '<span><strong>→</strong> Forward</span><span><strong>⇌</strong> Reversible</span><span><strong>┄&gt;</strong> Membrane transport</span><span><strong>─·─&gt;</strong> Multiple steps</span><span><strong>⇒</strong> Electron flow</span><span><strong>···</strong> Co-substrate / product</span></div><p>Drag to pan · Scroll to zoom · Click any metabolite, enzyme, or organelle</p><p>Human skeletal myocyte highlighting GLUT4, Phosphocreatine (CKM), AMP/Ca²⁺-regulated PYGM, Glycerol 3-P shuttle, SCOT ketolysis, Cori &amp; Glucose–Alanine export.</p>',
    groupLabels: { core: "TCA cycle", carb: "Carbohydrate", lipid: "Lipid & Ketones", amino: "BCAA & Alanine", energy: "Energy & PCr" },
    nodes: mNodes,
    reactions: mReactions,
    anatomy: mAnatomy,
    zones: mZones,
    pathwayCaptions: mCaptions,
    controls: mControls,
    hormones: mHormones,
    guide: mGuide,
    pathwayCatalog: mPathwayCatalog,
    drawOrganelle: drawMuscleOrganelles,
    cellLeft: -12.86,
    boundsExtras: () => [[-17.45, -10.3], [19.0, 11.8]]
  };
})();

// CAM separates external CO₂ capture from daytime Rubisco activity in one cell.
const CAM_LEAF_SCENE=(()=>{
  const cyt="CAM mesophyll cytosol", vac="Vacuole", str="Chloroplast stroma", thy="Thylakoid membrane";
  const night="CAM night fixation";
  const day="CAM daylight decarboxylation";
  const calvin="Calvin–Benson cycle";
  const light="Thylakoid light reactions";
  const nodes={},reactions=[];
  const add=(place,group,rows)=>addPlantNodes(nodes,place,group,rows);
  const steps=(path,place,section,rows)=>addPlantSteps(nodes,reactions,path,place,section,rows);
  const stageSource="lehninger";
  add("Intercellular air space","core",[["camAir","Carbon dioxide",-18.35,9.1,"co2","CO₂ (air)"]]);
  add(cyt,"core",[
    ["camDissolved","Carbon dioxide",-14.48,9.1,"co2","CO₂ (cytosol)"],
    ["camHco3","Bicarbonate",-11.8,9.1,"hco3","HCO₃⁻"],
    ["camPep","Phosphoenolpyruvate",-11.8,6.1,"pep","PEP"],
    ["camOaa","Oxaloacetate",-6.6,8.5,"oaa"],
    ["camMalNight","L-Malate",-1.7,8.6,"mal","Malate (night, cytosol)"],
    ["camMalDay","L-Malate",4.1,1.0,"mal","Malate (day, cytosol)"],
    ["camPyr","Pyruvate",-.5,1.0,"pyr","Pyruvate (day)",
      "Three of malate’s four carbons remain in pyruvate. In this CAM model, pyruvate phosphate dikinase (PPDK) converts pyruvate to PEP. Gluconeogenesis then replenishes chloroplast starch, which supplies PEP the following night."],
    ["camCo2","Carbon dioxide",-5.2,1.05,"co2","CO₂ from malate"]
  ]);
  add(vac,"core",[
    ["camAcid","L-Malic acid",8.8,6.0,"malicAcid","Malic acid (vacuole)",
      "The vacuole accumulates malate and acid overnight. Stored carbon is released during the following light period."]
  ]);
  add(str,"carb",[
    ["camRuBP","D-Ribulose 1,5-bisphosphate",-10.5,-3.1,"rubp","Ribulose 1,5-BP"],
    ["camPg3","3-Phosphoglycerate",-5.5,-3.1,"pg3","3-PG"],
    ["camGap","D-Glyceraldehyde 3-phosphate",-5.6,-5.65,"gap","GAP"],
    ["camRu5","D-Ribulose 5-phosphate",-10.7,-5.65,"ru5p","Ribulose 5-P"],
    ["camStarch","Starch",1.2,-4.0,"starch","Starch reserve",
      "Daytime starch formation draws on newly fixed carbon and carbon recycled from pyruvate. At night, starch breakdown supplies PEP for the next round of CO₂ capture."]
  ]);
  add(str,"energy",[
    ["camNadph","NADPH",-.8,-7.0,"nadph","NADPH (stroma)"],
    ["camAtp","ATP",4.4,-6.65,"atp","ATP (stroma)"]
  ]);
  add("Thylakoid lumen","energy",[
    ["camWater","Water",-12.0,-9.0,"h2o","H₂O"],
    ["camO2","Dioxygen",-8.7,-9.95,"o2","O₂"],
    ["camProtons","Proton-motive force",-3.6,-9.9,null,"Lumen H⁺ gradient","The light reactions build an electrochemical gradient across the thylakoid membrane. Proton flow from the lumen to the stroma drives ATP synthesis."]
  ]);
  add(thy,"energy",[["camPq","Plastoquinol",-7.6,-8.75,"pqh2","PQH₂"]]);

  steps(night,cyt,"cam",[
    ["camAir","camDissolved","CO₂ entry","CO₂ diffusion into the mesophyll","CO₂ (air) → CO₂ (cytosol)",
      {transport:true,where:"Mesophyll plasma membrane"}],
    ["camDissolved","camHco3","CA (CAM)","Carbonic anhydrase","CO₂ + H₂O ⇌ HCO₃⁻ + H⁺",
      {rev:true,note:"Stomata open at night, when the cooler air permits CO₂ uptake with less water loss."}],
    ["camPep","camOaa","PEPC (CAM)","Phosphoenolpyruvate carboxylase",
      "PEP + HCO₃⁻ → oxaloacetate + Pᵢ",{input:"camHco3",mode:"ana",cofactor:"Mg²⁺"}],
    ["camOaa","camMalNight","MDH (CAM)","Malate dehydrogenase",
      "Oxaloacetate + NADH + H⁺ ⇌ L-malate + NAD⁺",{rev:true,mode:"ana"}],
    ["camMalNight","camAcid","Vacuolar malate storage","Nighttime vacuolar malate accumulation",
      "L-Malate (cytosol) → malic acid equivalents (vacuole)",{transport:true,where:"Tonoplast",mode:"ana"}],
    ["camStarch","camPep","Reserve carbohydrate to PEP","Starch mobilization and glycolysis",
      "Starch-derived hexose phosphates → phosphoenolpyruvate",{multi:true,mode:"cat",bend:-1.55,
        note:"The model uses starch as a representative carbohydrate reserve feeding nighttime glycolysis."}]
  ]);
  steps(day,cyt,"cam",[
    ["camAcid","camMalDay","Vacuolar malate release","Daytime malate release",
      "Malic acid equivalents (vacuole) → L-malate (cytosol)",{transport:true,where:"Tonoplast",mode:"cat"}],
    ["camMalDay","camPyr","NADP-ME (CAM)","NADP-dependent malic enzyme",
      "L-Malate + NADP⁺ → pyruvate + CO₂ + NADPH",{output:"camCo2",mode:"cat",
        note:"NADP-malic enzyme releases one carbon as CO₂ for Rubisco. The remaining three form pyruvate. PPDK converts this pyruvate to PEP for gluconeogenesis and starch replenishment."}]
  ]);
  steps(calvin,str,"calvin",[
    ["camRuBP","camPg3","Rubisco","Ribulose-1,5-bisphosphate carboxylase",
      "RuBP + CO₂ + H₂O → 2 × 3-phosphoglycerate",{input:"camCo2",mode:"ana",cofactor:"Mg²⁺"}],
    ["camPg3","camGap","PGK / NADP-GAPDH (CAM)","Reduction of 3-phosphoglycerate",
      "3-Phosphoglycerate + ATP + NADPH + H⁺ → GAP + ADP + Pᵢ + NADP⁺",
      {links:["camAtp","camNadph"],multi:true,mode:"ana",
        steps:["Phosphoglycerate kinase forms 1,3-bisphosphoglycerate.","GAP dehydrogenase uses NADPH to form glyceraldehyde 3-phosphate."]}],
    ["camGap","camRu5","Ru5P regeneration (CAM)","Rearrangement of triose phosphates",
      "5 Triose phosphates → 3 ribulose 5-phosphates + 2 Pᵢ",{multi:true,mode:"ana",
        note:"The rearrangements are shown step by step in the C3 Leaf and C4 Leaf views."}],
    ["camRu5","camRuBP","PRK","Phosphoribulokinase",
      "Ribulose 5-P + ATP → ribulose 1,5-BP + ADP",{links:["camAtp"],mode:"ana",cofactor:"Mg²⁺"}],
    ["camGap","camStarch","Starch synthesis (CAM)","Replenishment of chloroplast starch",
      "Triose phosphates → hexose phosphates → ADP-glucose → starch",{multi:true,mode:"ana",
        note:"The arrow follows triose phosphate from the Calvin cycle. Pyruvate from malate also supplies carbon via PPDK and gluconeogenesis. Both routes feed the hexose phosphate pool used to make starch."}]
  ]);
  steps(light,thy,"light",[
    ["camWater","camPq","PSII","Photosystem II",
      "2 H₂O + 2 PQ + 4 H⁺(stroma) + 4 hν → O₂ + 2 PQH₂ + 4 H⁺(lumen)",
      {output:"camO2",electron:true,mode:"ana"}],
    ["camPq","camNadph","b₆f / PSI / FNR (CAM)","Cytochrome b₆f, photosystem I and FNR",
      "PQH₂ transfers electrons via plastocyanin and PSI to ferredoxin, which reduces NADP⁺ via FNR.",
      {output:"camProtons",electron:true,multi:true,mode:"ana"}],
    ["camProtons","camAtp","CF₀CF₁","Chloroplast ATP synthase",
      "ADP + Pᵢ → ATP + H₂O",{electron:true,mode:"ana",note:"The thylakoid proton gradient drives ATP synthesis on the stromal side."}]
  ]);

  const anatomy={
    camVacuole:{name:"Vacuole",position:[11.0,8.5,0],anchor:[11.0,8.5,0],color:"#7a7190",
      text:"Organic acid accumulates overnight behind the tonoplast. During daylight, malate exits the vacuole and is decarboxylated."},
    camChloroplast:{name:"Chloroplast",position:[-12.6,-1.85,0],anchor:[-12.6,-1.85,0],color:"#4b856c",
      text:"The light reactions supply ATP and NADPH. Rubisco assimilates CO₂ released from stored malate during the day."},
    camCytosol:{name:"Cytosol",position:[-13.55,3.35,0],anchor:[-13.55,3.35,0],color:"#71879a",
      text:"Nighttime PEP carboxylation forms oxaloacetate and malate. This schematic follows the NADP-malic-enzyme route described in Lehninger §20.2."}
  };
  const zones=[
    {title:"Night · CO₂ capture",rect:[-16.1,4.55,.40,10.7],color:"#8b84ae",fill:true,bottomLabel:true},
    {title:"Day · CO₂ release",rect:[-6.5,-.55,7.45,3.25],color:"#bd9565",fill:true,bottomLabel:true}
  ];
  function drawCAMOrganelles() {
    const scale=mapFrame().scale*camera.zoom;
    drawZones(false);
    organicEnvelope(project([6.45,9.5]),project([16.8,2.45]),"reticulum",Math.max(2.8,scale*.17));
    chloroplastEnvelope(-15.35,-1.37,8.38,-11.63,scale);
    roundedMembrane(project([-13.25,-8.75]),project([6.8,-10.55]),"thylakoid",scale*.72,Math.max(1.7,scale*.11));
    drawMembraneProteins([
      {code:"PSII",label:"PSII",x:-10.45,y:-8.75,kind:"ps",fill:"#cceee0",stroke:"#2b855b"},
      {code:"b₆f / PSI / FNR (CAM)",label:"b₆f",x:-4.75,y:-8.75,kind:"dimer",fill:"#dfd9f3",stroke:"#6c5ba6"},
      {code:"b₆f / PSI / FNR (CAM)",label:"PSI",x:-2.0,y:-8.75,kind:"ps",fill:"#cbe8d4",stroke:"#25704a"},
      {code:"CF₀CF₁",label:"CF₁",x:4.75,y:-8.75,kind:"atp",fill:"#f5ebd0",stroke:"#b5852a"}
    ],["energy","carb"],.85);
  }

  const nightCodes=new Set(reactions.filter(r=>r.pathway===night).map(r=>r.code));
  const hormones={
    light:{name:"Day · Closed stomata",family:"CAM phase",
      description:"Stored malate leaves the vacuole. NADP-malic enzyme releases CO₂, and light-driven ATP and NADPH support the Calvin cycle.",
      effects:Object.fromEntries(reactions.map(r=>[r.code,rule(nightCodes.has(r.code)?-1:1,"minutes",
        nightCodes.has(r.code)?"Nighttime uptake and storage yield to daytime use of the organic-acid reserve.":"Daylight phase of the textbook CAM model.",stageSource)]))},
    dark:{name:"Night · Open stomata",family:"CAM phase",
      description:"PEP carboxylase captures incoming CO₂ and malate accumulates in the vacuole. The light reactions pause.",
      effects:Object.fromEntries(reactions.map(r=>[r.code,rule(nightCodes.has(r.code)?1:-1,"minutes",
        nightCodes.has(r.code)?"Nighttime fixation replenishes the vacuolar organic-acid reserve.":"This route is emphasized during the light period.",stageSource)]))}
  };
  return {
    id:"camLeaf",title:"CAM Plant Leaf",panelTitle:"Day / Night",
    panelContext:"Crassulacean acid metabolism · One mesophyll cell",
    panelEmptyText:"Choose day or night to highlight the textbook CAM sequence.",
    panelHelp:"Line styles show the dominant phase of the schematic CAM cycle.",
    mapKeyHtml:'<span><strong>→</strong> Forward</span><span><strong>⇌</strong> Reversible</span><span><strong>┄&gt;</strong> Transport</span><span><strong>─·─&gt;</strong> Multiple steps</span><span><strong>⇒</strong> Electron flow</span></div><p>Lehninger, 6th ed., §20.2, pp. 818–819. Nighttime CO₂ capture and daytime CO₂ assimilation occur in the same cell.</p>',
    groupLabels:{core:"CAM carbon fixation",carb:"Calvin & Starch",energy:"Light reactions"},
    nodes,reactions,anatomy,zones,pathwayCaptions:[],controls:[],hormones,
    guide:[
      ["Night fixation","PEP carboxylase captures inorganic carbon, and the vacuole stores it as malic acid.","PEPC (CAM)"],
      ["Daytime CO₂ release","Malate yields CO₂ for Rubisco and a three-carbon pyruvate. PPDK converts pyruvate to PEP, and gluconeogenesis returns that carbon to starch.","NADP-ME (CAM)"],
      ["Calvin–Benson cycle","The chloroplast uses light-derived ATP and NADPH to assimilate CO₂. Some of the triose phosphate replenishes starch.","Rubisco"]
    ],
    pathwayCatalog:[
      ["Night","Night fixation & storage",r=>r.pathway===night],
      ["Day","Day malate use & Calvin cycle",r=>r.pathway===day || r.pathway===calvin],
      ["Light","Thylakoid light reactions",r=>r.pathway===light]
    ],
    drawOrganelle:drawCAMOrganelles,
    cellLeft:-16.37,
    boundsExtras:()=>[[-19.6,-11.85],[17.2,10.95]]
  };
})();

// Chapter 23 teaching overlays for selected human states.
Object.assign(regulationSources, {
  fuelStates: {url:null,label:"Lehninger Principles of Biochemistry, 6th ed. · Chapter 23",context:"Hormonal regulation and integration of mammalian fuel metabolism. See also the course slides on prolonged fasting and uncontrolled diabetes."},
  adiponectin: {url:"https://pubmed.ncbi.nlm.nih.gov/12368907/",label:"Yamauchi et al. (2002) · Nature Medicine",context:"Experimental evidence for adiponectin–AMPK signaling and tissue-specific control of glucose use and fatty acid oxidation."}
});

const humanStates = {
  fed: {name:"Fed", signal:"insulin", muscle:"restFed", text:"After a meal, insulin promotes glycogen storage and fuel use. Muscle and adipose tissue take up glucose through GLUT4."},
  fasting: {name:"Overnight fasting", signal:"glucagon", muscle:"fasting", text:"Lower insulin and a higher glucagon-to-insulin ratio favor hepatic glucose output and mobilize adipose fuel."},
  prolonged: {name:"Prolonged fasting", signal:"glucagon", muscle:"prolonged", text:"As liver glycogen declines, gluconeogenesis sustains glucose output and ketones become a major brain fuel."},
  exercise: {name:"Exercise", signal:"epinephrine", muscle:"endurance", text:"The liver supplies glucose. Contracting muscle uses ATP and recruits GLUT4 through contraction-linked signaling."},
  deficiency: {name:"Type 1 · Low insulin", signal:"lowInsulin", muscle:"deficiency", text:"Marked insulin deficiency reduces insulin-stimulated glucose uptake and permits excess hepatic glucose and ketone production."},
  resistance: {name:"Type 2 · Insulin resistance", signal:"insulinResistance", muscle:"resistance", text:"Target tissues are less responsive to insulin. Muscle takes up less glucose and the liver suppresses glucose output less effectively."}
};

const fuelFlux = (direction, mechanism) => ({
  ...rule(direction, "state", mechanism, "fuelStates"), readout:"pathway flux"
});
function pickEffects(model, names) {
  return Object.fromEntries(names.map(code => {
    if (!model.effects[code]) throw new Error(`Missing ${model.name} effect for ${code}`);
    return [code, model.effects[code]];
  }));
}
function humanStateOverlay(key, effects, description) {
  return {name:humanStates[key].name, family:"Physiological states", description:description || humanStates[key].text, effects};
}

const gluconeogenicEffects = pickEffects(hormones.glucagon, ["PCK1", "G6PC1", "FBP1"]);
Object.assign(hormones, {
  adiponectin: {
    name:"Adiponectin", family:"Adipokines",
    description:"Signals from adipose tissue can activate hepatic AMPK, inhibit acetyl-CoA carboxylase and reduce gluconeogenic capacity.",
    effects:{
      ACACA:rule(-1,"minutes","Adiponectin-dependent AMPK phosphorylates and inhibits acetyl-CoA carboxylase.","adiponectin"),
      PCK1:rule(-1,"hours","Adiponectin signaling lowers expression of hepatic gluconeogenic enzymes including cytosolic PEPCK in experimental models.","adiponectin"),
      G6PC1:rule(-1,"hours","Adiponectin signaling lowers hepatic glucose-6-phosphatase expression in experimental models.","adiponectin")
    }
  },
  fed:humanStateOverlay("fed",pickEffects(hormones.insulin,["GYS2", "PYGL", "PFK-1", "PCK1", "ACACA", "FASN·KS", "CPT1"])),
  fasting:humanStateOverlay("fasting",{
    ...pickEffects(hormones.glucagon,["PYGL","GYS2","PFK-1","CPT1"]), ...gluconeogenicEffects
  }),
  prolonged:humanStateOverlay("prolonged",{
    ...gluconeogenicEffects, ...pickEffects(hormones.glucagon,["CPT1","HMGCS2"]),
    PYGL:fuelFlux(-1,"Glycogen-derived glucose output falls relative to the earlier fast as liver glycogen is depleted. This reflects substrate availability.")
  }),
  exercise:humanStateOverlay("exercise",{
    ...pickEffects(hormones.epinephrine,["PYGL","GYS2"]),
    G6PC1:fuelFlux(1,"Hepatic glucose release increases during exercise as glycogenolysis and gluconeogenesis supply glucose 6-phosphate for hydrolysis.")
  }),
  deficiency:humanStateOverlay("deficiency",{
    PCK1:fuelFlux(1,"Reduced insulin restraint favors hepatic gluconeogenesis and glucose output."),
    G6PC1:fuelFlux(1,"The liver releases excess glucose when insulin restraint on hepatic glucose production is lost."),
    CPT1:fuelFlux(1,"Increased adipose lipolysis supplies fatty acids. Low malonyl-CoA favors their entry into hepatic mitochondria."),
    HMGCS2:fuelFlux(1,"High fatty acid delivery and oxidation supply acetyl-CoA for hepatic ketone production."),
    "FASN·KS":fuelFlux(-1,"Marked insulin deficiency limits the normal fed-state program for fatty acid synthesis.")
  }),
  resistance:humanStateOverlay("resistance",{
    G6PC1:fuelFlux(1,"Hepatic glucose output is inadequately suppressed by insulin. Altered control of gluconeogenesis contributes to fasting hyperglycemia.")
  })
});

const muscleHormones = MUSCLE_SCENE.hormones;
Object.assign(muscleHormones, {
  insulin:{
    name:"Insulin",family:"Peptide hormones",
    description:"Insulin stimulates skeletal muscle glucose uptake and glycogen storage in the fed state.",
    effects:pickEffects(muscleHormones.restFed,["GLUT4","GYS1"])
  },
  epinephrine:{
    name:"Epinephrine",family:"Catecholamines",
    description:"Adrenal epinephrine supports glycogen mobilization in skeletal muscle through adrenergic signaling.",
    effects:{PYGM:rule(1,"minutes","β-Adrenergic signaling raises cAMP. PKA activates phosphorylase kinase, promoting glycogen breakdown.","fuelStates")}
  },
  adiponectin:{
    name:"Adiponectin",family:"Adipokines",
    description:"Adiponectin signaling in skeletal muscle favors fatty acid oxidation and can increase glucose utilization.",
    effects:{"β-Oxidation":{...rule(1,"minutes","Adiponectin activates AMPK, which inhibits ACC and relieves malonyl-CoA restraint on fatty acid oxidation in experimental models.","adiponectin"), readout:"pathway flux"}}
  },
  fasting:humanStateOverlay("fasting",{
    GLUT4:fuelFlux(-1,"Lower circulating insulin reduces insulin-stimulated glucose uptake in resting muscle."),
    "β-Oxidation":fuelFlux(1,"Resting muscle relies more on fatty acids released by adipose tissue.")
  },"At rest during overnight fasting, muscle relies more on fatty acids. Lower insulin reduces insulin-stimulated glucose uptake."),
  prolonged:humanStateOverlay("prolonged",{
    GLUT4:fuelFlux(-1,"Insulin-stimulated glucose uptake stays low at rest."),
    "β-Oxidation":fuelFlux(1,"Fatty acids remain a major resting muscle fuel as the brain adapts to liver-derived ketones.")
  },"Resting muscle relies heavily on fatty acids during prolonged fasting. Ketone utilization varies with the duration of fasting."),
  deficiency:humanStateOverlay("deficiency",{
    GLUT4:fuelFlux(-1,"Severe lack of insulin decreases insulin-mediated recruitment of GLUT4 to the sarcolemma."),
    GYS1:fuelFlux(-1,"A fall in insulin signaling and in glucose uptake reduces muscle glycogen synthesis.")
  },"Severe insulin deficiency impairs insulin-stimulated glucose uptake and glycogen storage in resting skeletal muscle."),
  resistance:humanStateOverlay("resistance",{
    GLUT4:fuelFlux(-1,"Muscle is less responsive to insulin, reducing GLUT4-mediated glucose uptake at a given insulin exposure."),
    GYS1:fuelFlux(-1,"Impaired uptake and insulin signaling reduce post-meal glycogen synthesis in skeletal muscle.")
  })
});

const endocrineSignals = {
  insulin:{
    name:"Insulin", source:"Pancreatic β cells", targets:"Liver · Skeletal muscle · Adipose",
    color:"#287d72", paths:["M242,322 Q238,313 233,308","M283,333 Q321,344 345,302","M239,344 Q211,349 206,380"],
    text:"Promotes hepatic glycogen storage and GLUT4-mediated glucose uptake in muscle and adipose tissue. Restrains adipose lipolysis.",
    maps:{liver:"insulin",muscle:"insulin"}
  },
  glucagon:{
    name:"Glucagon", source:"Pancreatic α cells", targets:"Liver",
    color:"#97601d", paths:["M242,322 Q238,313 233,308"],
    text:"Promotes hepatic glucose output through cAMP signaling. During fasting it supports a shift toward fatty acid oxidation and ketogenesis.",
    maps:{liver:"glucagon"}
  },
  epinephrine:{
    name:"Epinephrine", source:"Adrenal medulla", targets:"Liver · Skeletal muscle · Adipose",
    color:"#a6513d", adrenal:true,
    paths:["M262,360 C186,360 150,321 178,298","M280,360 Q335,351 352,306","M263,366 Q237,366 218,383"],
    text:"Mobilizes glycogen in liver and muscle and promotes adipose lipolysis. Contraction also stimulates muscle glucose uptake independently.",
    maps:{liver:"epinephrine",muscle:"epinephrine"}
  },
  cortisol:{
    name:"Cortisol", source:"Adrenal cortex", targets:"Liver · Skeletal muscle",
    color:"#845c85", adrenal:true,
    paths:["M262,360 C186,360 150,321 178,298","M280,360 Q335,351 352,306"],
    text:"Supports gluconeogenic enzyme expression in liver and mobilizes protein-derived amino acids in muscle during sustained stress.",
    maps:{liver:"cortisol"}
  },
  adiponectin:{
    name:"Adiponectin", source:"Adipose tissue", targets:"Liver · Skeletal muscle",
    color:"#3a7496", paths:["M194,381 Q178,347 196,320","M233,407 C331,401 342,344 363,308"],
    text:"Adiponectin activates AMPK in experimental models, coordinating fatty acid use in muscle with lower hepatic gluconeogenic capacity.",
    maps:{liver:"adiponectin",muscle:"adiponectin"}
  },
  leptin:{
    name:"Leptin", source:"Adipose tissue", targets:"Hypothalamus",
    color:"#725a9e", hypothalamus:true,
    paths:["M176,390 C105,358 85,201 204,164"],
    text:"Signals the size of energy stores to the hypothalamus, helping regulate appetite and energy expenditure."
  },
  lowInsulin:{
    name:"Insulin deficiency", source:"Pancreatic β cells", targets:"Liver · Skeletal muscle · Adipose",
    color:"#9b5265", reduced:true, paths:["M242,322 Q238,313 233,308","M283,333 Q321,344 345,302","M239,344 Q211,349 206,380"],
    text:"These dashed routes show reduced insulin signaling. The liver produces more glucose and ketones and muscle glucose uptake falls.",
    maps:{liver:"deficiency",muscle:"deficiency"}
  },
  insulinResistance:{
    name:"Insulin resistance", source:"Pancreatic β cells", targets:"Reduced tissue response",
    color:"#99662a", endpoints:[[233,308],[345,302],[206,380]],
    paths:["M242,322 Q238,313 233,308","M283,333 Q321,344 345,302","M239,344 Q211,349 206,380"],
    text:"Insulin still circulates. The rings mark a weaker response in liver, skeletal muscle and adipose tissue.",
    maps:{liver:"resistance",muscle:"resistance"}
  }
};

// Rose marks refer to named groups in the atlas drawings or to bonds in the RDKit SVG.
// Shared schemes are restricted to the same conversion and direction.
const relatedSchemes = Object.fromEntries(Object.entries({
  "glc:g6p":"glc:g6p", "g6p:g1p":"g6p:g1p", "glycogen:g1p":"glycogen:g1p",
  "g6p:f6p":"g6p:f6p", "f6p:fbp":"f6p:fbp", "fbp:f6p":"fbp:f6p",
  "fbp:gap":"fbp:gap", "dhap:gap":"dhap:gap", "gap:bpg":"gap:bpg",
  "bpg:pg3":"bpg:pg3", "pg3:pg2":"pg3:pg2", "pg2:pep":"pg2:pep", "pep:pyr":"pep:pyrC",
  "pyr:lac":"pyrC:lac", "pyr:ala":"pyrC:alaC", "dhap:g3p":"dhap:g3p", "glyc:g3p":"glyc:g3p",
  "pal:acylCoA":"pal:palCoA", "pyr:acoa":"pyr:acoa", "oaa:citrate":"oaa:citrate",
  "citrate:iso":"citrate:iso", "iso:akg":"iso:akg", "akg:scoa":"akg:scoa", "scoa:succ":"scoa:succ",
  "succ:fum":"succ:fum", "fum:mal":"fum:mal", "mal:oaa":"mal:oaa", "mal:pyr":"malC:pyrC",
  "g1p:udpg":"g1p:udpg", "g6p:pgl":"g6p:pgl", "pgl:pg6":"pgl:pg6", "pg6:ru5p":"pg6:ru5p",
  "ru5p:r5p":"ru5p:r5p", "r5p:prpp":"r5p:prpp", "glu:gln":"gluC:glnC",
  "acoa:mcoa":"acoaC:mcoa", "acylCoA:enoyl":"facoaM:enoyl", "enoyl:hacoa":"enoyl:hacoa",
  "hacoa:kacoa":"hacoa:kacoa", "kacoa:acoa":"kacoa:acoaB"
}).map(([pair,key])=>[pair,{...chemistry[key],mechanism:mechanisms[key]}]));

const reversibleSchemes = {
  "gap:dhap":["dhap:gap","Aldose–ketose isomerization shifts the carbonyl between C1 and C2."],
  "pg3:bpg":["bpg:pg3","ATP supplies the phosphoryl group that forms the C1 acyl phosphate."],
  "bpg:gap":["gap:bpg","The C1 acyl phosphate is reduced to an aldehyde. Inorganic phosphate is released."],
  "pg2:pg3":["pg3:pg2","The phosphate group shifts from C2 to C3."],
  "pep:pg2":["pg2:pep","Hydration of the PEP double bond gives a hydroxyl group on C3."],
  "f6p:g6p":["g6p:f6p","Ring opening allows the carbonyl to shift from C2 to C1 before ring closure."],
  "acoa:citrate":["oaa:citrate","The acetyl carbon forms a C–C bond with the oxaloacetate carbonyl carbon. Hydrolysis releases CoA."],
  "oaa:mal":["mal:oaa","Reduction of the C2 carbonyl produces the stereospecific C2 alcohol."],
  "r5p:ru5p":["ru5p:r5p","The carbonyl shifts from the C1 aldehyde to the C2 ketone."],
  "xu5p:ru5p":["ru5p:xu5p","The configuration of the C3 hydroxyl group inverts."],
  "g3p:dhap":["dhap:g3p","The C2 alcohol is oxidized to the ketone."],
  "bhb:acac":["acac:bhb","The β-hydroxyl group is oxidized to a ketone, reducing NAD⁺."],
  "aacoa:acoa":["acoaB:aacoaM","CoA-SH cleaves the C–C bond of acetoacetyl-CoA to yield two acetyl-CoA molecules."],
  "asp:oaa":["oaaC:aspC","The amino group is transferred from aspartate to 2-oxoglutarate, yielding oxaloacetate and glutamate."],
  "f6p:e4p":["e4p:f6p","Transketolase transfers a two-carbon unit from fructose 6-phosphate to GAP, yielding erythrose 4-phosphate and xylulose 5-phosphate."],
  "s7p:r5p":["r5p:s7p","Transketolase transfers a two-carbon unit from sedoheptulose 7-phosphate to GAP, yielding ribose 5-phosphate and xylulose 5-phosphate."]
};

function depictionSide(spec) {
  return spec.split("+").map(item=>{
    const [id,marks="",label]=item.trim().split("|");
    return [id,marks,label];
  });
}

const atlasVisuals = [
  [/^FASN·MAT-A$/, "acoa|b-c", "fasPrimer|c1-c2",
    "MAT transfers the acetyl group from CoA to the phosphopantetheine arm of ACP."],
  [/^FASN·Transfer$/, "fasAcyl|c1-c2", "fasKS|c1-c2",
    "The thioester moves from the ACP arm to the cysteine sulfur of KS. The chain length stays the same."],
  [/^FASN·KS$/, "malonylACP|bond-2|Malonyl-ACP + fasKS|c1-c2", "fasKeto|c1-c2 + co2|b",
    "Malonyl-ACP loses CO₂. Its two remaining carbons join the chain held by KS."],
  [/^FASN·KR$/, "fasKeto|c1-s1", "fasHydroxy|c1-s1",
    "NADPH reduces the β-carbonyl to a D-β-hydroxyl group."],
  [/^FASN·DH$/, "fasHydroxy|c1-s1 c1-c2", "fasEnoyl|c1-c2 + h2o",
    "Loss of water forms a trans double bond between C2 and C3."],
  [/^FASN·ER$/, "fasEnoyl|c1-c2", "fasLong|c1-c2",
    "A second NADPH reduces the double bond to give a saturated chain."],
  [/^FASN·TE$/, "fasC16|c0-c1", "pal|c0",
    "Hydrolysis breaks the thioester linkage between the C₁₆ chain and ACP."],
  [/^CPT1B$/, "acylCoA|c3-c4|Acyl-CoA (cytosol)", "acylCarn|c3-c4|Acylcarnitine",
    "CPT1B forms the carnitine ester at the outer membrane. CACT carries it across the inner membrane, then CPT2 restores acyl-CoA in the matrix.", "First step of the carnitine shuttle"],
  [/^β-Oxidation$/, "acylCoA|c1-c2|Acyl-CoA (Cₙ) + coash|b + q", "acoa|a b-c + acylShort|c1-c2|Acyl-CoA (Cₙ₋₂) + qh2",
    "Thiolysis releases a two-carbon acetyl group. Electrons from the first oxidation reach ubiquinone through ETF and ETF–ubiquinone oxidoreductase.", "One round of β-oxidation"],
  [/^CA(?: \(CAM\))?$/, "co2|a-b b-c", "hco3|bond-1 bond-2|Bicarbonate",
    "Carbonic anhydrase hydrates dissolved CO₂ in the cytosol to form bicarbonate."],
  [/^PEPC/, "pep|b-c b-p + hco3||Bicarbonate", "oaa|b-c c-d d + pi||Pᵢ",
    "PEP forms a new C–C bond with bicarbonate carbon. Loss of phosphate yields oxaloacetate."],
  [/^PPDK$/, "pyr|b-o", "pep|b-c b-p",
    "A phosphoryl group is transferred via an enzyme-bound phosphohistidine to the pyruvate enolate. ATP and Pᵢ supply the phosphoryl groups."],
  [/^PEPCK$/, "oaa|c-d d + atp|rib", "pep|b-c b-p + co2|b + adp|rib",
    "Decarboxylation generates the enolate that accepts a phosphoryl group. Plant PEPCK uses ATP in this reaction."],
  [/^PF(P|KM)$/, "f6p|a", "fbp|a",
    "Phosphorylation at C1 adds the second phosphate ester to the fructose skeleton."],
  [/^GYS1$/, "udpg|c1-c1s + glycogen|oh4", "glycogen|c1-c1s oh4",
    "The activated glucosyl group from UDP-glucose forms an α(1→4) linkage at a nonreducing glycogen end. Glucose 1-phosphate supplies UDP-glucose upstream."],
  [/^ALDOA \/ TPI$/, "fbp|c-d b-c d-e", "gap|a-ao + dhap|b-o",
    "Aldolase splits the C3–C4 bond. Triose phosphate isomerase interconverts the two triose phosphates."],
  [/^(?:FBA·s|cFBA|FBA|FBA \(BS\))$/, "dhap|a-b + gap|a-ao", "fbp|c-d d-do",
    "Aldolase joins DHAP and GAP through the C3–C4 bond of fructose 1,6-bisphosphate."],
  [/^(?:FBA·s2|Sedoheptulose aldolase)/, "e4p|a-ao + dhap|a-b", "sbp|bond-9 bond-10|Sedoheptulose 1,7-bisphosphate",
    "Condensation forms a C3–C4 bond between DHAP and erythrose 4-phosphate. The aldehyde oxygen becomes the C4 hydroxyl."],
  [/^SBPase/, "sbp|bond-3|Sedoheptulose 1,7-bisphosphate", "s7p|a + pi||Pᵢ",
    "Hydrolysis removes the phosphate at C1, leaving the C7 phosphate ester."],
  [/^PRK/, "ru5p|a + atp|rib", "rubp|bond-3|Ribulose 1,5-bisphosphate + adp|rib",
    "Phosphoribulokinase transfers a phosphoryl group from ATP to the C1 hydroxyl of ribulose 5-phosphate."],
  [/^Rubisco$/, "rubp|bond-0 bond-7|Ribulose 1,5-bisphosphate + co2|b", "pg3|a a-b|2 × 3-Phosphoglycerate",
    "CO₂ adds to the RuBP enediolate. Hydration and cleavage of the six-carbon intermediate yield two 3-phosphoglycerates."],
  [/^Rubisco \(O₂\)/, "rubp|bond-0 bond-7|Ribulose 1,5-bisphosphate + o2|a-b", "pg2c|bond-0|2-Phosphoglycolate + pg3|a",
    "O₂ addition and cleavage yield one 2-phosphoglycolate and one 3-phosphoglycerate."],
  [/^PGLP$/, "pg2c|bond-4|2-Phosphoglycolate", "glycolate|bond-3|Glycolate + pi||Pᵢ",
    "Hydrolysis removes the phosphate from phosphoglycolate."],
  [/^GOX \/ CAT$/, "glycolate|bond-3|Glycolate + o2|a-b", "glyoxylate|bond-0|Glyoxylate + h2o2|bond-0|Hydrogen peroxide",
    "Glycolate oxidase converts the alcohol to an aldehyde. Catalase then disproportionates the H₂O₂ produced."],
  [/^GGAT$/, "glyoxylate|bond-0|Glyoxylate + glu|b-n", "gly|c0-c1 + akg|b-o",
    "Transamination replaces the glyoxylate carbonyl with an amino group. Glutamate supplies that nitrogen."],
  [/^SGAT$/, "ser|c2-s2 + glyoxylate|bond-0|Glyoxylate", "hpyr|bond-0|Hydroxypyruvate + gly|c0-c1",
    "Serine transfers its amino group to glyoxylate, producing hydroxypyruvate and glycine."],
  [/^HPR1$/, "hpyr|bond-0|Hydroxypyruvate", "glycerate|bond-3|D-Glycerate",
    "NADH reduces the C2 ketone to the C2 hydroxyl."],
  [/^GLYK$/, "glycerate|bond-5|D-Glycerate + atp|rib", "pg3|c + adp|rib",
    "Glycerate kinase transfers a phosphoryl group from ATP to the C3 hydroxyl."],
  [/^AGPase/, "g1p|c1s + atp|rib", "adpg|bond-18|ADP-glucose + pp||PPᵢ",
    "The glucose 1-phosphate oxygen bonds to the α-phosphorus of ATP, forming ADP-glucose and releasing PPᵢ."],
  [/^SPS(?: |$)/, "udpg|c1-c1s + f6p|b-bo", "suc6p|bond-4 bond-5|Sucrose 6′-phosphate",
    "UDP-glucose supplies the glucosyl group. The anomeric centers of glucose and fructose are joined by the sucrose glycosidic linkage."],
  [/^SPP(?: |$)/, "suc6p|bond-12|Sucrose 6′-phosphate", "suc|bond-11|Sucrose + pi||Pᵢ",
    "Hydrolysis removes the phosphate from the fructosyl C6′ position."],
  [/^NR$/, "nitrate|n-o", "nitrite|n-oa n-ob",
    "Nitrate reductase reduces nitrate to nitrite and removes one oxygen as water."],
  [/^NiR$/, "nitrite|n-oa n-ob", "nh4|n + h2o",
    "Nitrite accepts six electrons in the ferredoxin-dependent reduction to ammonium. Its oxygen leaves as water."],
  [/^Fd-GOGAT$/, "gln + akg|b-o", "glu|b-n|2 × L-Glutamate",
    "Glutamine supplies amide nitrogen to 2-oxoglutarate. Reductive incorporation leaves both carbon skeletons as glutamate."],
  [/^(?:MAT|FASN·MAT-M)$/, "mcoa|c2-c3", "malonylACP|bond-5|Malonyl-ACP",
    "The malonyl group is transferred from CoA sulfur to the phosphopantetheine sulfur of ACP."],
  [/^KAS$/, "malonylACP|bond-2|Malonyl-ACP + acylACP|bond-5|Acyl-ACP", "ketoACP|bond-3|3-Ketoacyl-ACP + co2|b",
    "Decarboxylation drives condensation. The new C–C bond extends the acyl chain by two carbons."],
  [/^KAR$/, "ketoACP|bond-2|3-Ketoacyl-ACP", "hydroxyACP|bond-2|(3R)-3-Hydroxyacyl-ACP",
    "NADPH reduces the C3 ketone to the C3 alcohol."],
  [/^HAD$/, "hydroxyACP|bond-2 bond-3|3-Hydroxyacyl-ACP", "enoylACP|bond-2|trans-Δ²-Enoyl-ACP + h2o",
    "Elimination of water forms the trans C2=C3 bond."],
  [/^ENR$/, "enoylACP|bond-2|trans-Δ²-Enoyl-ACP", "acylACP|bond-2|Saturated acyl-ACP",
    "Reduction of the C2=C3 double bond produces a saturated acyl chain."],
  [/^Acyl-ACP TE$/, "fasC16|c0-c1|Palmitoyl-ACP", "pal|c0|Palmitate",
    "Hydrolysis releases the fatty acid from the ACP thioester."],
  [/^SDP1$/, "tag|c0 c2 s1", "pal|c0|Fatty acid (palmitate shown)",
    "Lipolysis hydrolyzes the ester bonds stepwise. The overall mobilization route releases fatty acids and glycerol."],
  [/^ICL$/, "iso|b-c b-o", "glyoxylate|bond-0|Glyoxylate + succ|a",
    "Cleavage of isocitrate yields glyoxylate and succinate. The alcohol-bearing carbon becomes the glyoxylate aldehyde."],
  [/^MLS$/, "glyoxylate|bond-0|Glyoxylate + acoa|a b-c", "mal|b-c b-o + coash|b",
    "The acetyl carbon attacks the glyoxylate aldehyde. Hydrolysis of the resulting thioester releases L-malate and CoA."],
  [/^CAT$/, "h2o2|bond-0|2 × Hydrogen peroxide", "h2o||2 × Water + o2|a-b",
    "Catalase uses one peroxide to oxidize heme and a second peroxide to return the heme to its resting state."],
  [/^BCAT2$/, "leu|c3-s3|L-Leucine (example) + akg|b-o", "kic|bond-4|α-Ketoisocaproate + glu|b-n",
    "The branched-chain amino group is transferred to 2-oxoglutarate through PLP. Leucine illustrates the reaction."],
  [/^CKM$/, "pcr|bond-8|Phosphocreatine + adp|rib", "cr|bond-7|Creatine + atp|rib",
    "Creatine kinase transfers the phosphoryl group from phosphocreatine to ADP in the ATP-buffering direction."],
  [/^Myosin ATPase$/, "atp|rib", "adp|rib + pi||Pᵢ", "Hydrolysis cleaves the terminal phosphoanhydride bond of ATP."],
  [/^AK1$/, "adp|rib|2 × ADP", "atp|rib + amp|rib", "Adenylate kinase transfers a phosphoryl group from one ADP to the other."],
  [/^SCOT /, "acac|c3 + scoa|a-b", "aacoa|c3-c4 + succ|a",
    "Succinyl-CoA donates CoA to the carboxylate of acetoacetate, generating an acetoacetyl thioester."],
  [/^mGPD2$/, "g3p|c2-s2 + q|top bottom a-top d-bottom", "dhap|b-o + qh2|top bottom a-top d-bottom",
    "The C2 alcohol of glycerol 3-phosphate is oxidized through the enzyme's FAD. Ubiquinone accepts the reducing equivalents."],
  [/^PSII(?: \(M\))?$/, "h2o||2 × Water + pq|bond-4 bond-9|2 × Plastoquinone",
    "o2|a-b + pqh2|bond-4 bond-9|2 × Plastoquinol",
    "The oxygen-evolving complex oxidizes water. Electrons transferred through PSII reduce plastoquinone at the Qᴮ site."],
  [/^Complex I$/, "nadh|c4 c4-h4a c4-h4b + q|top bottom a-top d-bottom",
    "nadOx|c4 + qh2|top bottom a-top d-bottom",
    "NADH transfers a hydride to FMN. Electrons move through iron–sulfur centers to ubiquinone."],
  [/^Complex III$/, "qh2|top bottom a-top d-bottom", "q|top bottom a-top d-bottom",
    "In the Q cycle, ubiquinol is oxidized and cytochrome c is reduced in one-electron steps."],
  [/^Complex IV$/, "o2|a-b", "h2o",
    "Cytochrome c donates electrons to the heme–copper center. Reduction cleaves the O–O bond and forms water."],
  [/^Cyt b₆f$/, "pqh2|bond-4 bond-9|Plastoquinol", "pq|bond-4 bond-9|Plastoquinone",
    "The Q cycle oxidizes plastoquinol and passes one electron at a time to plastocyanin."],
  [/^FNR$/, "nadpOx|c4", "nadph|c4 c4-h4a c4-h4b",
    "Ferredoxin supplies two successive electrons. Reduced FAD delivers a hydride to NADP⁺."],
  [/^b₆f \/ PSI/, "pqh2|bond-4 bond-9|Plastoquinol + nadpOx|c4", "pq|bond-4 bond-9|Plastoquinone + nadph|c4 c4-h4a c4-h4b",
    "Cytochrome b₆f oxidizes plastoquinol. Light re-excites the electrons in PSI and the ferredoxin–FNR relay reduces NADP⁺.", "Coupled energy transfer"],
  [/^III \/ IV \/ V$/, "qh2|top bottom + o2|a-b + adp|rib", "q|top bottom + h2o + atp|rib",
    "Quinol oxidation and oxygen reduction drive proton pumping. Return of protons through ATP synthase powers ATP formation.", "Coupled energy transfer"],
  [/^MCT1 \/ BDH1$/, "bhb|c1-s1", "acac|c1-s1",
    "After uptake of β-hydroxybutyrate, BDH1 oxidizes the C3 alcohol to the ketone.", "Net conversion"],
  [/^Complex II \/ FH$/, "succ|b-c + q|top bottom", "mal|b-c b-o + qh2|top bottom",
    "Succinate is oxidized to fumarate. Fumarase then adds water across the double bond to form L-malate.", "Net conversion"],
  [/^ACO2 \/ IDH3$/, "citrate|c-o", "akg|b-o + co2|b",
    "Aconitase moves the hydroxyl group. Isocitrate dehydrogenase then oxidizes the alcohol and releases CO₂.", "Net conversion"],
  [/^PGK \/ NADP-GAPDH/, "pg3|a + atp|rib + nadph|c4", "gap|a-ao + adp|rib + nadpOx|c4",
    "The C1 carboxylate is phosphorylated to 1,3-bisphosphoglycerate and then reduced to the triose phosphate aldehyde.", "Net conversion"],
  [/^GAPDH \/ ENO$/, "gap|a-ao", "pep|b-c b-p",
    "Oxidation, phosphate transfer and dehydration convert GAP to PEP through 1,3-bisphosphoglycerate, 3-PG and 2-PG.", "Net conversion"],
  [/^GDC \/ SHMT$/, "gly|c0-c1 c1-c2|2 × Glycine", "ser|c0-c1 c1-c2 + co2|b + nh4|n",
    "One glycine is decarboxylated. Its one-carbon unit passes through tetrahydrofolate and is added to a second glycine to form serine.", "Net conversion"],
  [/^SS \/ SBE$/, "adpg|bond-22|ADP-glucose", "starch|bond-4|Starch (repeat unit)",
    "Starch synthase transfers glucose to α(1→4) chains. Branching enzyme introduces α(1→6) branch points.", "Net conversion"],
  [/^(?:ATP synthase|CF₀CF₁(?: \(M\))?)$/, "adp|rib + pi||Pᵢ", "atp|rib + h2o",
    "Proton flow drives rotation and changes the catalytic sites of ATP synthase. ADP and inorganic phosphate form ATP."],
];

function oxidizedNicotinamide(reduced,name) {
  const {h4a,h4b,...atoms}=reduced.atoms;
  const bonds=reduced.bonds.filter(([a,b])=>![a,b].some(id=>id==="h4a" || id==="h4b"));
  const ring=["n1-c2","c2-c3","c3-c4","c4-c5","c5-c6","c6-n1"];
  const conjugated=new Set(["n1-c2","c3-c4","c5-c6"]);
  atoms.n1=[...atoms.n1.slice(0,2),"N⁺"];
  return molecule(name,atoms,bonds.map(([a,b,type])=>
    [a,b,ring.includes(a+"-"+b) ? conjugated.has(a+"-"+b) ? 2 : 1 : type]));
}
molecules.nadOx=oxidizedNicotinamide(molecules.nadh,"NAD⁺");
molecules.nadpOx=oxidizedNicotinamide(molecules.nadph,"NADP⁺");

Object.assign(moleculeForNode,{
  macpS_leaf:"malonylACP",kacpS_leaf:"ketoACP",hacpS_leaf:"hydroxyACP",eacpS_leaf:"enoylACP",aacpS_leaf:"acylACP"
});

const visualMechanisms = {
  Rubisco:[
    ["Enediolate formation","An active-site base removes a proton from C3 of ribulose 1,5-bisphosphate. Mg²⁺ stabilizes the enediolate."],
    ["Carboxylation","C2 adds to CO₂ and forms the six-carbon intermediate."],
    ["Hydration and cleavage","The C2–C3 bond cleaves after hydration, producing two molecules of 3-phosphoglycerate."]
  ],
  ICL:[
    ["Carbon–carbon cleavage","The enzyme catalyzes a retro-aldol cleavage of isocitrate."],
    ["Product formation","The oxygen-bearing fragment becomes glyoxylate. Protonation of the succinate fragment completes the reaction."]
  ]
};

function reactionDepiction(r,key) {
  if(r.diagram)return r.diagram;
  const exact=chemistry[key];
  if (exact) return {...exact,mechanism:mechanisms[key]};
  // Fallback cards show named map participants only. Never infer a covalent
  // change from transport or from endpoints of a condensed pathway.
  const specified=atlasVisuals.find(([code])=>code.test(r.code));
  if (specified) {
    const [,left,right,change,title]=specified;
    const explanation=visualMechanisms[r.code];
    return {left:depictionSide(left),right:depictionSide(right),change,title,
      mechanism:explanation ? ()=>`<ol class="mechanism-steps">${explanation.map(([title,text])=>`<li><b>${title}</b><p>${text}</p></li>`).join("")}</ol>` : null};
  }
  const pair=nodeMolecule(r.from)+":"+nodeMolecule(r.to);
  if (activeSceneId!=="liver" && relatedSchemes[pair] && (!r.multi && !r.transport || /^(?:CD36|PXA1|ACX \/ CAT)/.test(r.code))) return relatedSchemes[pair];
  if (activeSceneId!=="liver" && reversibleSchemes[pair] && !r.multi && !r.transport) {
    const [ref,change]=reversibleSchemes[pair];
    const scheme=chemistry[ref];
    if (pair==="acoa:citrate") return {...scheme,mechanism:mechanisms[ref]};
    const target=nodeMolecule(r.to);
    const product=scheme.left.find(card=>card[0]===target);
    const right=product ? [product,...scheme.left.filter(card=>card!==product)] : scheme.left;
    return {left:scheme.right,right,change};
  }
  if (activeSceneId!=="liver" && pair==="dhap:fbp" && !r.multi) {
    const scheme=chemistry["fbp:gap"];
    return {left:scheme.right,right:scheme.left,change:"Aldolase forms the C3–C4 bond of fructose 1,6-bisphosphate."};
  }

  const card=id=>[nodeMolecule(id),"",nodes[id].label || nodes[id].name];
  const side=ids=>ids.filter(Boolean).map(card);
  const from=nodes[r.from], to=nodes[r.to];
  const transfer=r.transport && !r.multi;
  return {
    left:side([r.from,r.input]),right:side([r.to,r.output]),
    title:transfer ? "Compartment transfer" : r.multi ? "Net conversion" : r.electron ? "Coupled energy transfer" : "Reaction participants",
    change:transfer ? `${from.location} ${reactionArrow(r)} ${to.location}` :
      r.multi ? "Structures show the displayed endpoints of the combined steps." : "",
    selected:true
  };
}

// A tour follows the same reactions and compartments available in the main atlas.
const toLiver = "M346,289 C319,314 285,311 254,290";
const toMuscle = "M260,283 C289,251 320,253 344,279";
const metabolismTours = {
  cori: {
    title: "The Cori Cycle",
    summary: "Follow muscle lactate to the liver and glucose back to muscle.",
    color: "#287d76",
    reference: "Lehninger, 6th ed., Fig. 23–19",
    steps: [
      {
        scene: "muscle", place: "Skeletal muscle", title: "Make lactate during glycolysis",
        text: "Lactate dehydrogenase reduces pyruvate to lactate and regenerates NAD⁺ for glycolysis. Lactate can then leave the muscle through a monocarboxylate transporter.",
        reactions: ["LDHA", "MCT4"], inspect: ["Inspect LDH", "LDHA"]
      },
      {
        scene: "overview", place: "Bloodstream", title: "Carry lactate to the liver",
        text: "Blood carries some of the lactate released by working muscle to the liver. Follow that portion of lactate through the Cori cycle.",
        routes: [{path:toLiver, label:"Lactate", at:[326,326]}]
      },
      {
        scene: "liver", place: "Liver", title: "Rebuild glucose by gluconeogenesis",
        text: "Liver LDH oxidizes lactate to pyruvate. Gluconeogenesis uses the pyruvate carbon and consumes energy to make glucose. The atlas shows the route through malate to cytosolic PEP.",
        reactions: ["LDH","VDAC","MPC1/2","PC","MDH2","SLC25A11","MDH1","PCK1",
          "ENO1","PGAM1","PGK1","GAPDH","TPI1","ALDOB","FBP1","GPI","SLC37A4","G6PC1","Glucose export"],
        inspect: ["Inspect pyruvate carboxylase", "PC"]
      },
      {
        scene: "overview", place: "Bloodstream", title: "Return glucose to muscle",
        text: "The liver releases glucose into the blood. Muscle can take it up again and use it for glycolysis or replenish glycogen.",
        routes: [{path:toLiver, label:"Lactate", at:[326,326]}, {path:toMuscle, label:"Glucose", at:[300,245]}]
      }
    ]
  },
  nitrogen: {
    title: "From Amino Nitrogen to Urea",
    summary: "Follow alanine from muscle to liver, then urea to the kidney.",
    color: "#966122",
    reference: "Course Ch. 18, slides 16–28 · Lehninger, 6th ed., §§18.1–18.2",
    steps: [
      {
        scene: "muscle", place: "Skeletal muscle", title: "Pack an amino group into alanine",
        text: "Muscle BCAT2 transfers amino nitrogen to glutamate in mitochondria. In the cytosol, ALT1 transfers nitrogen from glutamate to pyruvate, forming alanine for export. The map condenses the transfer between compartments.",
        reactions: ["BCAT2","ALT1","Ala export"], inspect: ["Inspect ALT", "ALT1"]
      },
      {
        scene: "overview", place: "Bloodstream", title: "Carry amino nitrogen to the liver",
        text: "Alanine carries both carbon and amino nitrogen from muscle. Glutamine is another major carrier of nitrogen from peripheral tissues.",
        routes: [{path:toLiver, label:"Alanine", at:[326,326]}]
      },
      {
        scene: "liver", place: "Liver", title: "Release the nitrogen from its carriers",
        text: "Liver ALT transfers alanine's amino group to α-ketoglutarate, forming glutamate and pyruvate. Glutamate can supply ammonium by deamination or donate an amino group to form aspartate. Glutaminase also releases ammonium from glutamine.",
        reactions: ["ALT1","Citrin · SLC25A13","GLUD1","GOT1","GLS"], inspect: ["Inspect glutamate dehydrogenase", "GLUD1"]
      },
      {
        scene: "liver", place: "Liver · Matrix and cytosol", title: "Put two nitrogen atoms into urea",
        text: "CPS1 captures ammonium in the mitochondrial matrix. Citrulline carries that nitrogen to the cytosol, where aspartate supplies the second nitrogen. Arginase releases urea and regenerates ornithine.",
        reactions: ["CPS1","OTC","ORNT1·in","ORNT1·out","ASS1","ASL","ARG1"], inspect: ["Inspect arginase", "ARG1"]
      },
      {
        scene: "overview", place: "Kidney", title: "Excrete urea in urine",
        text: "Urea made in the liver enters the blood. The kidneys excrete it in urine, completing this route for the disposal of amino nitrogen.",
        routes: [
          {path:"M248,301 C303,310 311,351 279,371", label:"Urea in blood", at:[353,345]},
          {path:"M288,398 C317,406 339,434 363,455", label:"Urine", at:[372,475]}
        ]
      }
    ]
  }
};

let guidedTour = null;
let guidedHighlight = null;

function currentGuidedStep() {
  return guidedTour?.tour.steps[guidedTour.index] || null;
}

function renderGuidedTourPanel() {
  const panel=document.querySelector("#tourPanel");
  const trigger=document.querySelector("#tourTrigger");
  trigger.setAttribute("aria-expanded","true");
  panel.hidden=false;
  const step=currentGuidedStep();
  if (!step) {
    panel.style.removeProperty("--tour-accent");
    panel.innerHTML=`
      <div class="tour-panel-head"><h2 id="tourTitle" tabindex="-1">Guided Tours</h2><button type="button" data-tour-action="close" class="tour-close" aria-label="Close guided tours">×</button></div>
      <div class="tour-options">${Object.entries(metabolismTours).map(([id,tour])=>`
        <button type="button" data-tour-start="${id}" style="--tour-option:${tour.color}">
          <strong>${tour.title}</strong><span>${tour.summary}</span>
        </button>`).join("")}</div>`;
  } else {
    const {tour,index}=guidedTour;
    const last=index===tour.steps.length-1;
    const overview=step.scene==="overview";
    panel.style.setProperty("--tour-accent",tour.color);
    panel.innerHTML=`
      <div class="tour-panel-head"><div class="tour-name">${tour.title}</div><button type="button" data-tour-action="close" class="tour-close" aria-label="Exit tour">×</button></div>
      <div class="tour-progress" aria-label="Step ${index+1} of ${tour.steps.length}">${tour.steps.map((_,i)=>`<i class="${i<=index ? "tour-progress-done" : ""}"></i>`).join("")}</div>
      <div class="tour-location">${step.place}<span>${index+1} / ${tour.steps.length}</span></div>
      <h2 id="tourTitle" tabindex="-1">${step.title}</h2>
      <p>${step.text}</p>
      <div class="tour-utilities">
        ${step.inspect ? `<button type="button" data-tour-action="inspect">${step.inspect[0]} ↗</button>` : ""}
        ${overview && !reduceMotion ? '<button type="button" data-tour-action="replay">Replay flow</button>' : ""}
        <details class="tour-source"><summary>Source</summary><small>${tour.reference}</small></details>
      </div>
      <nav class="tour-nav" aria-label="Tour steps">
        <button type="button" data-tour-action="back" ${index===0 ? "disabled" : ""}>Back</button>
        <button type="button" data-tour-action="${last ? "finish" : "next"}" class="tour-next">${last ? "Finish" : "Next →"}</button>
      </nav>`;
  }
  panel.scrollTop=0;
  panel.querySelector("#tourTitle")?.focus({preventScroll:true});
}

function startGuidedTour(id) {
  const tour=metabolismTours[id];
  if (!Object.hasOwn(metabolismTours,id)) return false;
  guidedTour={id,tour,index:0};
  try { history.replaceState(null,"","#tour-"+id); } catch (_) {}
  visitGuidedStep(0);
  return true;
}

function visitGuidedStep(index) {
  if (!guidedTour || index<0 || index>=guidedTour.tour.steps.length) return;
  guidedTour.returnToStep=false;
  guidedTour.index=index;
  const step=currentGuidedStep();
  const codes=new Set(step.reactions);
  const nodeIds=new Set();
  for(const r of SCENES[step.scene]?.reactions || []) {
    if(codes.has(r.code)) for(const id of [r.from,r.to,r.input,r.output,...(r.links || [])]) if(id) nodeIds.add(id);
  }
  guidedHighlight=codes.size ? {codes,nodeIds,color:guidedTour.tour.color} : null;
  document.querySelector("#mapViewport").style.setProperty("--tour-accent",guidedTour.tour.color);
  showOverviewOrgan(null);
  activateScene(step.scene,false,true);
  renderGuidedTourPanel();
  if (guidedHighlight) fitGuidedStep();
}

function fitGuidedStep() {
  if(!guidedHighlight || !width || !height) return;
  const boxes=[...guidedHighlight.nodeIds].map(id=>nodeBoxes[id]).filter(Boolean);
  if(!boxes.length) return;
  const frame=mapFrame();
  const baseX=x=>frame.x+(x-frame.x-camera.panX)/camera.zoom;
  const baseY=y=>frame.y+(y-frame.y-camera.panY)/camera.zoom;
  const left=Math.min(...boxes.map(b=>baseX(b.left))), right=Math.max(...boxes.map(b=>baseX(b.right)));
  const top=Math.min(...boxes.map(b=>baseY(b.top))), bottom=Math.max(...boxes.map(b=>baseY(b.bottom)));
  const panel=document.querySelector("#tourPanel");
  const stacked=width<860 && !(height<=520 && width>=600);
  const availableLeft=width<620 ? 12 : 28;
  const availableRight=width-(stacked ? availableLeft : panel.offsetWidth+46);
  const availableTop=controlsBottom()+(height<500 ? 38 : 53);
  const availableBottom=Math.max(availableTop+70,height-(stacked ? panel.offsetHeight+24 : 50));
  const zoom=clamp(Math.min((availableRight-availableLeft)/(right-left+32),
    (availableBottom-availableTop)/(bottom-top+35)),.5,Math.max(2.45,34/frame.scale));
  target.zoom=zoom;
  target.panX=(availableLeft+availableRight)/2-frame.x-((left+right)/2-frame.x)*zoom;
  target.panY=(availableTop+availableBottom)/2-frame.y-((top+bottom)/2-frame.y)*zoom;
  draw();
}

function dismissGuidedTour({focus=false, changingScene=false}={}) {
  const panel=document.querySelector("#tourPanel");
  if(!panel || panel.hidden) return;
  const hadTour=Boolean(guidedTour);
  guidedTour=null;
  guidedHighlight=null;
  panel.hidden=true;
  const trigger=document.querySelector("#tourTrigger");
  trigger.setAttribute("aria-expanded","false");
  if (hadTour && !changingScene) {
    try { history.replaceState(null,"","#"+activeSceneId); } catch (_) {}
    if (activeSceneId==="overview") renderOverviewFlows();
    else {
      closePopup();
      Object.assign(target,initial);
    }
  }
  if(focus) trigger.focus({preventScroll:true});
}

function initGuidedTours() {
  const panel=document.querySelector("#tourPanel");
  const trigger=document.querySelector("#tourTrigger");
  new ResizeObserver(()=>{
    if(guidedHighlight && !selection && !panel.hidden)fitGuidedStep();
  }).observe(panel);
  trigger.addEventListener("click",()=>{
    if(panel.hidden) {
      closePopup();showOverviewOrgan(null);
      for(const box of mapPanels)box.open=false;
      renderGuidedTourPanel();
    }
    else dismissGuidedTour({focus:true});
  });
  panel.addEventListener("click",event=>{
    const button=event.target.closest("button");
    if(!button) return;
    const {tourStart,tourAction}=button.dataset;
    if(tourStart) startGuidedTour(tourStart);
    if(tourAction==="close" || tourAction==="finish") dismissGuidedTour({focus:true});
    if(tourAction==="back") visitGuidedStep(guidedTour.index-1);
    if(tourAction==="next") visitGuidedStep(guidedTour.index+1);
    if(tourAction==="replay") renderOverviewFlows();
    if(tourAction==="inspect") {
      const index=reactions.findIndex(r=>r.code===currentGuidedStep().inspect[1]);
      if(index>=0) focusRegulatedReaction(index);
    }
  });
  panel.addEventListener("keydown",event=>{
    if (!guidedTour || !["ArrowLeft","ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    visitGuidedStep(guidedTour.index+(event.key==="ArrowRight" ? 1 : -1));
  });
}

function guidedOverviewPaths(step) {
  const color=guidedTour.tour.color;
  const sequential=step.routes.length>1;
  return overviewSignalPaths({color,paths:step.routes.map(route=>route.path)}, {repeat:sequential ? 1 : 2,paused:false,sequential})+
    step.routes.map(({label,at:[x,y]})=>{
      const width=label.length*6.7+18;
      return `<g class="ov-tour-label"><rect x="${x-width/2}" y="${y-12}" width="${width}" height="22" rx="11" fill="#fffdf9" stroke="${color}"/>
        <text x="${x}" y="${y+3}" fill="${color}" text-anchor="middle">${label}</text></g>`;
    }).join("");
}

// Each branch follows a sequence of existing reactions. Prefix ~ reverses
// a reversible step, > selects a second product, @ selects a starting pool.
// The explicit entries also distinguish competing routes from paired outputs.
const fatePalette=["#147865","#2c63a6","#854c91","#a05228","#50628d","#327582"];
const hub=(node,title,source,choices,kind="Alternative routes")=>({node,title,source,choices,kind});
const choice=(label,via,headline,why,gate)=>({label,via,headline,why,gate});
const leafSource="Ch. 20 · slides 54–57, 70–81, 89–91";
const starchLeaf="FBA·s|sFBPase|PGI·s|PGM·s|AGPase|SS / SBE";
const regenLeaf="FBA·s|sFBPase|TKT·s1|FBA·s2|SBPase|TKT·s2|RPI·s|PRK";
const sucroseLeaf="cFBA|cFBPase|cPGI|cPGM|UGPase|SPS|SPP";
const lowerLeaf="cGAPDH|cPGK|cPGAM|cENO|cPK";
const photoRecovery="PGLP|PLGG1|GOX / CAT|GGAT|Gly transport|GDC / SHMT|Ser transport|SGAT|HPR1|PLGG1 (in)|GLYK";
const lightSource="Ch. 19-II · slides 34–51";
const calvinLabel="GA3P · Calvin cycle";
const leafHubs=[
  hub("gapS","GA3P · chloroplast",leafSource,[
    choice("Starch",starchLeaf,"Store carbon inside the chloroplast","Triose phosphates combine to form hexose phosphates. A high stromal 3-PG to phosphate ratio favors ADP-glucose formation by AGPase. The leaf can use the starch at night.","AGPase"),
    choice("Sucrose","TPI·s|TPT|"+sucroseLeaf,"Send sugars to growing tissues","Triose phosphate exits in exchange for inorganic phosphate. Low cytosolic fructose 2,6-BP favors FBPase and sucrose synthesis. SPS joins UDP-glucose with a second hexose, fructose 6-P.","TPT"),
    choice("Glycolysis","TPI·s|TPT|cTPI|"+lowerLeaf,"Supply ATP to a developing leaf","The exported triose returns to GAP in the cytosol and enters lower glycolysis. One GAP gives one pyruvate, two ATP and one NADH. The plant can oxidize pyruvate further.","cGAPDH"),
    choice("RuBP renewal",regenLeaf,"Keep carbon fixation running","Five triose phosphates supply 15 carbons for three RuBP. Rearrangements also generate xylulose 5-P, which returns via RPE. PRK uses three ATP to rebuild the CO₂ acceptors.","PRK")
  ],calvinLabel),
  hub("rubp","RuBP · Rubisco","Ch. 20 · slides 62–68, 94–98",[
    choice("CO₂ fixation","Rubisco|PGK·s|GAPDH·s","Carboxylation gives two 3-PG","CO₂ competes with O₂ at Rubisco. Carboxylation adds one carbon to RuBP. ATP and NADPH then reduce the two 3-PG molecules to triose phosphates.","Rubisco"),
    choice("Oxygenation","Rubisco (O₂)|"+photoRecovery,"Recover carbon by photorespiration","Low CO₂ relative to O₂ favors oxygenation. Each event makes 3-PG and 2-phosphoglycolate. Recovering two of the latter yields one 3-PG and releases one CO₂ across three organelles.","Rubisco (O₂)")
  ]),
  hub("f6pS","Fructose 6-P · stroma",leafSource,[
    choice("Starch","PGI·s|PGM·s|AGPase|SS / SBE","Activate hexose as ADP-glucose","PGI and PGM rearrange the hexose before starch synthesis. ADP-glucose supplies glucose residues, distinct from the UDP-glucose used in sucrose synthesis.","AGPase"),
    choice("Xylulose arm","TKT·s1>xu5pS_leaf|RPE·s|PRK","Return a pentose by epimerization","The two transketolase reactions each yield one xylulose 5-P. Epimerase returns these two pentoses to ribulose 5-P. This trace follows the first.","RPE·s"),
    choice("Ribose arm","TKT·s1|FBA·s2|SBPase|TKT·s2|RPI·s|PRK","Rebuild the five-carbon acceptor","Transketolase transfers a two-carbon unit to GAP. Aldolase, SBPase and a second transketolase step redistribute the carbon skeletons for another turn.","TKT·s1")
  ]),
  hub("starch","Starch · day and night",leafSource,[
    choice("Daytime storage","@gapS|"+starchLeaf,"Set aside photosynthetic carbon","Carbon retained in the chloroplast can be stored locally as starch. AGPase activates glucose 1-P using ATP.","AGPase"),
    choice("Night export","Starch hydrolysis|Starch carbon export|cHK|cPGM|UGPase|SPS|SPP","Maintain sucrose supply at night","Hydrolysis releases soluble sugars, mainly maltose and some glucose. This map groups exported carbon into glucose equivalents for cytosolic sucrose synthesis.","Starch hydrolysis"),
    choice("Respiration","Starch hydrolysis|Starch carbon export|cHK|~cPGI|PFP|~cFBA|cTPI|"+lowerLeaf,"Fuel glycolysis in the dark","Exported sugar provides hexose phosphate. Cytosolic glycolysis supplies pyruvate to mitochondria while the light reactions are idle.","PFP")
  ],"Daily carbon use"),
  hub("dhapC","Triose phosphate · cytosol",leafSource,[
    choice("Sucrose",sucroseLeaf,"Combine two triose phosphates","In the light, plentiful triose phosphate and low fructose 2,6-BP favor cytosolic FBPase. Sucrose can leave the source leaf through the phloem.","cFBPase"),
    choice("Pyruvate","cTPI|"+lowerLeaf,"Use sugar for energy","Triose phosphate isomerase supplies GAP. The two substrate-level phosphorylation steps produce ATP. Developing tissues can use this route even in the light.","cTPI"),
    choice("3-PG return","cTPI|cGAPDH|cPGK|3-PG / Triose-P shuttle","Transfer reducing power and ATP","Oxidizing exported triose phosphate to 3-PG makes NADH and ATP in the cytosol. The return of 3-PG in exchange for another triose completes the exchange.","3-PG / Triose-P shuttle")
  ]),
  hub("f6pC","Fructose 6-P · cytosol","Ch. 20 · slides 56, 89–91",[
    choice("Sucrose","SPS|SPP","Use a hexose as the acceptor","When photosynthesis supplies carbon, cytosolic FBPase can replenish fructose 6-P. SPS combines it with UDP-glucose, and SPP removes phosphate.","SPS"),
    choice("Glycolysis","PFP|~cFBA|cTPI|"+lowerLeaf,"Commit hexose to breakdown","Fructose 2,6-BP activates plant PPᵢ-dependent phosphofructokinase and inhibits cytosolic FBPase. The highlighted direction uses PPᵢ and supports glycolysis.","PFP")
  ]),
  hub("f26bpC","Fructose 2,6-BP · leaf switch","Ch. 20 · slides 89–91",[
    choice("Glycolysis","@f6pC|PFP|~cFBA|cTPI|"+lowerLeaf,"Higher fructose 2,6-BP favors breakdown","Fructose 2,6-BP activates the PPᵢ-dependent phosphofructokinase in plant cytosol. The trace follows fructose 6-P toward pyruvate. The green link shows the regulator acting on the enzyme.","PFP"),
    choice("Sucrose","@dhapC|"+sucroseLeaf,"Lower fructose 2,6-BP favors synthesis","The red link identifies inhibition of cytosolic fructose 1,6-bisphosphatase. When fructose 2,6-BP falls, this inhibition eases. The trace follows the resulting route from triose phosphate to sucrose.","cFBPase")
  ],"Regulatory signal"),
  hub("g6pC","Glucose 6-P · leaf cytosol","Ch. 14 · slides 51–56 • Ch. 20 · slides 56–57, 89–91",[
    choice("Sucrose","cPGM|UGPase|SPS|SPP","Supply UDP-glucose","Glucose 6-P provides the glucosyl donor through glucose 1-P and also activates sucrose-phosphate synthase.","SPS"),
    choice("NADPH & ribose","cG6PD|cPGL|c6PGDH|cRPI|PRPP synthetase","Produce reducing power and pentoses","Oxidative pentose phosphate reactions make two NADPH per glucose 6-P oxidized. Ribose 5-P supplies PRPP for nucleotide synthesis.","cG6PD"),
    choice("Glycolysis","~cPGI|PFP|~cFBA|cTPI|"+lowerLeaf,"Burn reserve carbohydrate","In darkness, breakdown of daytime reserves supplies hexose phosphates. Cytosolic glycolysis can then provide pyruvate for respiration.","PFP")
  ]),
  hub("pyrC_p","Pyruvate · leaf respiration","Ch. 16 · TCA cycle • Ch. 19-I · respiration • Ch. 20 · nitrogen",[
    choice("Carbon","MPC|PDH·m|CS·m|ACO·m|IDH·m|OGDH·m|SCS·m|Complex II|FH·m|mMDH","Return the TCA acceptor","The mitochondrial carrier imports pyruvate. PDH removes CO₂ and transfers an acetyl group to CoA. The cycle regenerates oxaloacetate.","PDH·m"),
    choice("Reducing power","MPC|PDH·m>nadhM_p|Complex I|Complex III|Complex IV>c3_pmf|ATP synthase","Couple oxidation to ATP production","PDH also makes NADH. Electron transfer to oxygen supports proton pumping by I, III and IV. Protons returning through ATP synthase drive phosphorylation.","Complex I"),
    choice("Nitrogen","MPC|PDH·m|CS·m|ACO·m|IDH·m|2-Oxoglutarate supply|Fd-GOGAT","Provide a nitrogen acceptor","2-Oxoglutarate connects respiratory carbon metabolism to the chloroplast. Glutamate synthase uses its five-carbon skeleton to accept glutamine nitrogen.","Fd-GOGAT")
  ],"Carbon and reducing power"),
  hub("pqh2","Light reactions · thylakoid",lightSource,[
    choice("Electrons","@h2oL|PSII|Cyt b₆f|PSI|FNR","Transfer electrons from water to NADP⁺","PSII oxidizes water and releases O₂. Electrons pass through plastoquinone, cytochrome b₆f and plastocyanin to PSI. A second light input supports NADPH production.","PSII"),
    choice("Proton gradient","Cyt b₆f>hGradL|CF₀CF₁","Make ATP on the stromal side","Water oxidation and electron transport accumulate protons in the lumen. Return through chloroplast ATP synthase drives ATP formation.","CF₀CF₁")
  ],"Coupled functions"),
  hub("atpS","ATP · chloroplast",lightSource+" • Ch. 20 · carbon fixation • Ch. 21 · fatty acids",[
    choice("Reduction","PGK·s|GAPDH·s","Prepare 3-PG for reduction","ATP phosphorylates 3-PG. NADPH then reduces the activated intermediate to GA3P. Fixing three CO₂ requires six ATP in this phase.","PGK·s"),
    choice("Regeneration","PRK","Rebuild the CO₂ acceptor","PRK uses three additional ATP per three CO₂ to convert three ribulose 5-P into three RuBP."),
    choice("Starch","AGPase|SS / SBE","Activate a sugar donor","ATP helps form ADP-glucose, the donor for starch synthesis. Pyrophosphate hydrolysis favors the forward route.","AGPase"),
    choice("Fatty acids","Plastid ACC|MAT|KAS|KAR|HAD|ENR","Activate two-carbon units","ATP drives carboxylation of acetyl-CoA. The malonyl group passes to ACP and loses CO₂ during chain extension. The growing chain gains two carbons.","Plastid ACC"),
    choice("Nitrogen","GS2|Fd-GOGAT","Capture ammonium","Glutamine synthetase uses ATP to incorporate ammonium into glutamate. GOGAT transfers the amide nitrogen to 2-oxoglutarate.","GS2")
  ],"ATP-dependent reactions"),
  hub("nadphS","NADPH · chloroplast",lightSource+" • Ch. 20 · Calvin cycle • Ch. 21 · fatty acids",[
    choice("Triose phosphate","GAPDH·s","Reduce activated carbon","Stromal GAPDH uses NADPH to reduce 1,3-bisphosphoglycerate to GA3P. Six reductions consume six NADPH for each three CO₂ fixed."),
    choice("Fatty acids","KAR|HAD|ENR","Reduce a growing acyl chain","Ketoacyl-ACP reductase draws electrons from NADPH. Dehydration and another reduction complete the elongation round.","KAR")
  ],"Uses of reducing power"),
  hub("fdS_leaf","Reduced ferredoxin",lightSource+" • Ch. 22 · slides 13–14",[
    choice("NADPH","FNR","Reduce NADP⁺","FNR accepts two successive electrons from ferredoxin to make one NADPH. The Calvin cycle draws on this reducing power.","FNR"),
    choice("Cyclic flow","Cyclic e⁻ return|Cyt b₆f|PSI","Increase the ATP supply","Electrons return through the plastoquinone pool and cytochrome b₆f to PSI. This builds a proton gradient without net NADPH production or oxygen release.","Cyclic e⁻ return"),
    choice("Nitrite","NiR|GS2","Reduce nitrite for assimilation","Nitrite reductase uses six electrons from ferredoxin to produce ammonium. GS then incorporates it into glutamine using ATP.","NiR"),
    choice("Glutamate","Fd-GOGAT","Restore the glutamate pool","Fd-GOGAT transfers the amide nitrogen of glutamine to 2-oxoglutarate using reducing power. Two glutamates result. This trace follows electron use.","Fd-GOGAT")
  ],"Electron allocation"),
  hub("nh4S_leaf","Ammonium · chloroplast","Ch. 20 · slides 94–97 • Ch. 22 · slides 13–14",[
    choice("Nitrate","@nitrateC_leaf|NR|Nitrite import|NiR|GS2|Fd-GOGAT","Bring inorganic nitrogen into amino acids","Cytosolic nitrate reductase and chloroplast nitrite reductase supply ammonium. GS and GOGAT transfer that nitrogen to a carbon skeleton.","NiR"),
    choice("Recycling","@glyM|GDC / SHMT>nh4M|Photorespiratory N recovery|GS2|Fd-GOGAT","Recover photorespiratory nitrogen","Glycine conversion releases ammonia in mitochondria. Reassimilation in chloroplasts conserves nitrogen at the cost of ATP and reducing power.","GS2")
  ],"Two nitrogen sources"),
  hub("akgM","2-Oxoglutarate · leaf","Ch. 16 · slides 43–49 • Ch. 22 · slides 13–14",[
    choice("Oxidation","OGDH·m|SCS·m|Complex II|FH·m|mMDH","Continue mitochondrial respiration","Oxidative decarboxylation yields succinyl-CoA, NADH and CO₂. Subsequent TCA steps regenerate oxaloacetate.","OGDH·m"),
    choice("Assimilation","2-Oxoglutarate supply|Fd-GOGAT","Provide a carbon skeleton for nitrogen","Chloroplasts use imported 2-oxoglutarate to accept the amide nitrogen of glutamine. Ferredoxin supplies electrons.","Fd-GOGAT")
  ]),
  hub("aacpS_leaf","Acyl-ACP · chloroplast","Ch. 21 · slides 4–25",[
    choice("Extend","KAS|KAR|HAD|ENR","Add a two-carbon unit","KAS condenses an acyl primer with malonyl-ACP. Reduction, dehydration and reduction return a longer acyl-ACP. This is one round.","KAS"),
    choice("Release","Acyl-ACP TE","Release a finished fatty acid","Once the chain reaches a suitable length, thioesterase hydrolyzes the acyl-ACP bond. Palmitate is the illustrated product.","Acyl-ACP TE")
  ])
];

const c4Fix="NADP-ME>co2_bs|Rubisco|PGK (BS)|GAPDH (BS)";
const c4Return="NADP-ME|Pyruvate export (BS)|Plasmodesmata (3C)|Pyruvate import (M)|PPDK|PPT";
const c4Ribose="TKT1 (BS)|Sedoheptulose aldolase (BS)|SBPase (BS)|TKT2 (BS)|RPI (BS)|PRK";
const c4Hubs=[
  hub("gap_bs","GA3P · bundle sheath",leafSource+" • Ch. 20 · slides 98–102",[
    choice("Starch","FBA (BS)|sFBPase (BS)|PGI (BS stroma)|PGM (BS stroma)|AGPase|SS / SBE","Store carbon in the bundle sheath","Bundle-sheath chloroplasts convert triose phosphate to ADP-glucose for starch synthesis. This map follows an NADP–malic enzyme C₄ example.","AGPase"),
    choice("Sucrose","TPI (BS)|TPT|Triose-P to hexose-P|PGI (BS cytosol)|PGM (BS cytosol)|UGPase (BS)|SPS (BS)|SPP (BS)","Supply sucrose for transport","The phosphate translocator exchanges a triose phosphate for phosphate. Cytosolic hexose phosphates provide both substrates for SPS.","TPT"),
    choice("RuBP renewal","FBA (BS)|sFBPase (BS)|"+c4Ribose,"Regenerate the Calvin cycle acceptor","Five triose phosphates regenerate three RuBP. Concentrating CO₂ around Rubisco changes its environment but preserves the carbon balance of the Calvin cycle.","PRK")
  ],calvinLabel),
  hub("f6p_bs","Pentose regeneration · bundle sheath",leafSource,[
    choice("Xylulose arm","TKT1 (BS)>xu_bs_c4|RPE (BS)|PRK","Recover two of the three pentoses","Each of the two transketolase reactions produces one xylulose 5-P. Epimerase converts each to ribulose 5-P. This route follows the first one.","RPE (BS)"),
    choice("Ribose arm",c4Ribose,"Recover the third pentose","The remaining four-carbon product condenses with a triose. A second transketolase step produces ribose 5-P, which isomerase converts to ribulose 5-P.","TKT2 (BS)")
  ],"Parallel regeneration arms"),
  hub("mal_bs","Malate · bundle sheath","Ch. 20 · slides 98–102",[
    choice("Released CO₂",c4Fix,"Concentrate CO₂ near Rubisco","NADP–malic enzyme releases CO₂ and produces NADPH. Rubisco adds the liberated carbon to RuBP in the bundle sheath.","NADP-ME"),
    choice("Pyruvate return",c4Return,"Recover the three-carbon carrier","The same decarboxylation produces pyruvate. It returns to the mesophyll, where PPDK converts ATP to AMP to regenerate PEP.","PPDK")
  ],"Paired products"),
  hub("pep_c4","C₄ carbon pump","Ch. 20 · slides 98–102",[
    choice("Incoming carbon","@co2_air|CO₂ entry|CA|PEPC|DiT1|NADP-MDH|Malate export (M)|Plasmodesmata (4C)|Malate import (BS)|"+c4Fix,"Move carbon between cells","Carbonic anhydrase supplies bicarbonate to PEPC. The new four-carbon acid carries fixed carbon from mesophyll to bundle sheath.","PEPC"),
    choice("Carrier cycle","PEPC|DiT1|NADP-MDH|Malate export (M)|Plasmodesmata (4C)|Malate import (BS)|"+c4Return,"Close the PEP cycle","Follow the carrier through both cells. Regenerating PEP costs two high-energy phosphate bonds per CO₂ concentrated.","PPT")
  ],"Carbon and carrier"),
  hub("pqh2_mc","Light energy · C₄ cells",lightSource+" • Ch. 20 · slides 98–102",[
    choice("Reducing power","@h2o_mc|PSII (M)|b₆f / PSI (M)|NADP-MDH","Reduce oxaloacetate to malate","Light-driven electron flow supplies NADPH for malate formation in the mesophyll chloroplast.","NADP-MDH"),
    choice("Bundle sheath","@pqh2_bs|PSI Cyclic / CF₁|PRK","Supplement ATP through cyclic flow","In the bundle sheath chloroplast shown here, cyclic flow around PSI supports ATP synthesis without net production of NADPH or O₂. PRK spends ATP on RuBP renewal.","PSI Cyclic / CF₁"),
    choice("ATP supply","b₆f / PSI (M)>c4_pmf|CF₀CF₁ (M)|PPDK","Pay for PEP regeneration","Electron transport builds a proton gradient. ATP synthase uses the gradient and PPDK spends the resulting ATP. This trace follows energy coupling, not a transfer of electrons to ATP.","PPDK")
  ],"Coupled functions")
];
const camHubs=[
  hub("camGap","GA3P · daylight","Ch. 20 · slides 70–81 • Lehninger, Ch. 20 · CAM",[
    choice("Starch","Starch synthesis (CAM)|Reserve carbohydrate to PEP","Save daylight carbon for the night","The model stores net triose phosphate as starch. At night, reserve carbohydrate supplies PEP for the next round of CO₂ capture.","Starch synthesis (CAM)"),
    choice("RuBP renewal","Ru5P regeneration (CAM)|PRK","Keep the daytime cycle running","Carbon rearrangements regenerate ribulose 5-P. Phosphoribulokinase then consumes ATP to make RuBP.","PRK")
  ],calvinLabel),
  hub("camAcid","Malate · night and day","Lehninger, Ch. 20 · CAM",[
    choice("Night","@camAir|CO₂ entry|CA (CAM)|PEPC (CAM)|MDH (CAM)|Vacuolar malate storage","Capture CO₂ while stomata are open","PEPC uses bicarbonate and PEP to form oxaloacetate. Reduction gives malate, stored as malic acid in the vacuole overnight.","PEPC (CAM)"),
    choice("Day","Vacuolar malate release|NADP-ME (CAM)>camCo2|Rubisco|PGK / NADP-GAPDH (CAM)","Release CO₂ inside the same cell","With stomata largely closed, malate leaves the vacuole. The trace follows the CO₂ released to Rubisco. The other three carbons remain in pyruvate, which PPDK converts to PEP for starch replenishment via gluconeogenesis.","NADP-ME (CAM)")
  ],"Time-separated stages"),
  hub("camPq","Photochemistry · CAM",lightSource+" • Lehninger, Ch. 20",[
    choice("NADPH","@camWater|PSII|b₆f / PSI / FNR (CAM)|PGK / NADP-GAPDH (CAM)","Reduce fixed carbon","Daylight supplies reducing equivalents for the conversion of 3-PG to GAP. No new photosynthetic NADPH is made at night.","b₆f / PSI / FNR (CAM)"),
    choice("Proton gradient","b₆f / PSI / FNR (CAM)>camProtons|CF₀CF₁|PGK / NADP-GAPDH (CAM)","Power phosphorylation","Proton transfer helps ATP synthase make ATP. PGK uses ATP to activate 3-PG for reduction. Electrons and protons have distinct roles.","CF₀CF₁")
  ],"Coupled functions")
];


const seedSource="Ch. 16 · slides 54–60 • Ch. 20 · slides 31–33";
const seedBeta="ACX|Enoyl-CoA hydratase|3-Hydroxyacyl-CoA DH|KAT2";
const seedPEP="DIC|Complex II|FH|Malate export|cMDH|PEPCK";
const seedTriose="Enolase (GNG)|PGM (GNG)|PGK (GNG)|GAPDH (GNG)";
const seedSuc="FBA|cFBPase|PGI (seed)|PGM (seed)|UGPase (seed)|SPS|SPP";
const seedHubs=[
  hub("tag_s","Triacylglycerol · oil reserve",seedSource,[
    choice("Fatty acids","SDP1|PXA1 / LACS|"+seedBeta+"|CSY|ACO|ICL>succ_g|"+seedPEP+"|"+seedTriose+"|TPI|"+seedSuc,"Make sugar from stored fatty acids","β-Oxidation supplies acetyl-CoA. The glyoxylate cycle conserves carbon as succinate. Mitochondria produce malate for cytosolic gluconeogenesis. Multiple turns supply the carbon for sucrose.","ICL"),
    choice("Glycerol","SDP1>glyc_s|GK|GPDH|"+seedSuc,"Use the glycerol backbone","The same lipolysis releases glycerol. Glycerol kinase and glycerol 3-P dehydrogenase supply DHAP without the glyoxylate cycle. Other trioses provide the remaining carbon.","GPDH")
  ],"Paired products"),
  hub("acyl_g","Acyl-CoA · glyoxysome","Ch. 17 · slides 20–32, 43 • Ch. 20 · slide 31",[
    choice("Acetyl units",seedBeta+"|CSY|ACO|ICL>succ_g","Conserve carbon as succinate","Thiolysis releases an acetyl unit. Two acetyl units are needed per net succinate, with the second unit used by malate synthase.","KAT2"),
    choice("Shorter chain",seedBeta+">shortCoA_s|β-Oxidation repeat","Return for another round","The remaining acyl-CoA has two fewer carbons. It can enter another round of β-oxidation until the chain is fully cleaved.","KAT2"),
    choice("Peroxide","ACX>h2o2_g|CAT","Remove hydrogen peroxide","Acyl-CoA oxidase passes electrons to oxygen. Catalase converts the resulting H₂O₂ to water and O₂. This path tracks a by-product, not fatty acid carbon.","CAT")
  ],"Products of β-oxidation"),
  hub("iso_g","Isocitrate · glyoxysome",seedSource,[
    choice("Succinate","ICL>succ_g|"+seedPEP+"|"+seedTriose,"Send four carbons toward sugar","Isocitrate lyase releases succinate without oxidative decarboxylation. After export, mitochondrial enzymes supply malate for gluconeogenesis.","ICL"),
    choice("Glyoxylate","ICL|MLS|gMDH|CSY|ACO","Regenerate the acceptor","The two-carbon product combines with a second acetyl-CoA to form malate. Oxaloacetate is regenerated for the next condensation.","MLS")
  ],"Paired products"),
  hub("mal_m","Malate · seed mitochondrion",seedSource,[
    choice("Sucrose","Malate export|cMDH|PEPCK|"+seedTriose+"|TPI|"+seedSuc,"Supply the growing seedling","Cytosolic malate oxidation provides oxaloacetate and NADH. PEPCK directs the carbon into gluconeogenesis.","Malate export"),
    choice("Matrix NADH","mMDH>nadh_s|Complex I|Complex III|Complex IV","Transfer electrons to respiration","Malate oxidation in the matrix yields oxaloacetate and NADH. This trace follows reducing equivalents from NADH to oxygen.","mMDH")
  ]),
  hub("qh2_s","Respiration · germinating seed",seedSource+" • Ch. 19-I · respiration",[
    choice("NADH","@nadh_s|Complex I|Complex III|Complex IV","Reduce oxygen","Matrix NADH transfers electrons through Complex I to Q. The downstream complexes transfer them to oxygen, forming water.","Complex I"),
    choice("Succinate","@succ_m|Complex II>qh2_s|Complex III|Complex IV>seed_pmf|ATP synthase","Couple succinate oxidation to ATP supply","Succinate feeds Q through Complex II, which does not pump protons. Complexes III and IV support the gradient used for ATP synthesis.","Complex II")
  ],"Respiratory inputs"),
  hub("oaa_c","Oxaloacetate · seed cytosol",seedSource+" • Ch. 18 · slides 37–40",[
    choice("Oil carbon","@succ_m|Complex II|FH|Malate export|cMDH|PEPCK","Bring in malate carbon","Succinate-derived malate can leave the mitochondrion. Cytosolic MDH regenerates oxaloacetate, the substrate of PEPCK.","cMDH"),
    choice("Protein carbon","@protein_s|Storage proteolysis|AST (seed)|PEPCK","Recover aspartate carbon","As storage proteins are mobilized, transamination transfers the amino group to 2-oxoglutarate. Aspartate supplies an oxaloacetate skeleton.","AST (seed)")
  ],"Inputs to gluconeogenesis")
];

const muscleSource="Ch. 14 · slides 35–40, 63–78 • Ch. 23 · slides 23–28";
const muscleBurn="MPC1/2|PDH|CS|ACO2 / IDH3|OGDH|SUCLG|Complex II / FH|MDH2";
const muscleGly="GPI|PFKM|ALDOA / TPI|GAPDH / ENO|PKM1";
const muscleHubs=[
  hub("pyr_mc","Pyruvate · muscle",muscleSource+" • Ch. 18 · slide 18",[
    choice("Lactate","LDHA|MCT4","Regenerate cytosolic NAD⁺","Fast glycolysis needs NAD⁺. LDH reduces pyruvate to lactate, which can leave via MCT4 and return to the liver in the Cori cycle. Oxygen need not be absent.","LDHA"),
    choice("Oxidation",muscleBurn,"Supply the TCA cycle","When mitochondria can sustain oxidation, PDH releases CO₂ and supplies acetyl-CoA. Contraction-related Ca²⁺ stimulates PDH activation.","PDH"),
    choice("Alanine","ALT1|Ala export","Carry amino nitrogen to the liver","Glutamate transfers its amino group to pyruvate. The resulting alanine exports both nitrogen and a three-carbon skeleton.","ALT1")
  ]),
  hub("g6p_m","Glucose 6-P · muscle",muscleSource,[
    choice("Glycogen","PGM1|GYS1","Refill muscle glycogen","Insulin supports glycogen synthase activity at rest. Glucose 6-P also activates the synthase and feeds back on hexokinase II.","GYS1"),
    choice("Work",muscleGly+"|LDHA","Support rapid contraction","AMP favors PFK-1. A glucose unit entering glycolysis from glycogen bypasses hexokinase, giving three net ATP to lactate versus two from free glucose.","PFKM")
  ]),
  hub("dhap_m","DHAP · muscle",muscleSource+" • Ch. 19-I",[
    choice("Carbon","ALDOA / TPI|GAPDH / ENO|PKM1","Convert DHAP to GAP","Triose phosphate isomerase converts DHAP to GAP for the payoff phase. The muscle map groups this step with aldolase.","ALDOA / TPI"),
    choice("Electron shuttle","cGPD1|mGPD2|III / IV / V","Reoxidize cytosolic NADH","Cytosolic GPD reduces DHAP to glycerol 3-P. Mitochondrial GPD returns DHAP and transfers electrons to Q. The three-carbon carrier is recycled.","mGPD2")
  ],"Carbon and reducing power"),
  hub("acoa_mm","Acetyl-CoA · muscle","Ch. 16 · slides 7–21 • Ch. 17 · slides 41–53",[
    choice("Pyruvate","@pyr_mc|MPC1/2|PDH|CS","Oxidize carbohydrate","Mitochondrial pyruvate dehydrogenase supplies acetyl-CoA from pyruvate. Citrate synthase combines it with oxaloacetate.","PDH"),
    choice("Fatty acids","@fa_b|CD36 / ACSL1|CPT1B|β-Oxidation|CS","Use circulating fatty acids","CPT1B transfers the acyl group to carnitine at the outer membrane. CACT carries acylcarnitine across the inner membrane. CPT2 restores acyl-CoA for β-oxidation.","CPT1B"),
    choice("Ketones","@kb_b|MCT1 / BDH1|SCOT (OXCT1)|ACAT1|CS","Use liver-derived ketone bodies","Muscle has SCOT. It uses succinyl-CoA to activate acetoacetate. Thiolase releases two acetyl-CoA units for oxidation.","SCOT (OXCT1)")
  ],"Converging fuels"),
  hub("leu_m","Branched-chain amino acids","Ch. 18 · slides 18–20, 48",[
    choice("Nitrogen","BCAT2|ALT1|Ala export","Transfer nitrogen to alanine","Mitochondrial BCAT2 transfers amino nitrogen to 2-oxoglutarate. Cytosolic ALT1 uses glutamate to make alanine for export. The map summarizes nitrogen transfer between compartments.","ALT1"),
    choice("Carbon","BCAT2>kic_m","Keep the branched carbon skeleton","The same transamination yields a branched-chain α-keto acid. The representative leucine product is α-ketoisocaproate, a substrate for oxidative decarboxylation.","BCAT2")
  ],"Paired products"),
  hub("ca_sr","Ca²⁺ · contracting muscle","Ch. 15 · regulation • Ch. 16 · TCA cycle • Ch. 23 · muscle",[
    choice("Glycogen","@glyc_m|PYGM|~PGM1|"+muscleGly,"Mobilize glycogen as contraction begins","Ca²⁺ released by the sarcoplasmic reticulum binds the calmodulin subunit of phosphorylase kinase. This kinase activates glycogen phosphorylase, supplying glucose 1-P.","PYGM"),
    choice("Pyruvate","@pyr_mc|MPC1/2|PDH|CS","Activate the entry to oxidation","As mitochondrial Ca²⁺ rises, PDH phosphatase removes inhibitory phosphates from PDH. Pyruvate can then provide acetyl-CoA for citrate formation.","PDH"),
    choice("TCA cycle","@acoa_mm|CS|ACO2 / IDH3|OGDH|SUCLG","Match NADH supply to work","Mitochondrial Ca²⁺ stimulates oxidative dehydrogenases, including 2-oxoglutarate dehydrogenase. NADH from these reactions supports respiration.","OGDH")
  ],"Regulatory signal"),
  hub("atp_mc","ATP supply · contracting muscle","Ch. 23 · slides 23–28 • Ch. 19-I",[
    choice("PCr buffer","@pcr_m|CKM>atp_mc|Myosin ATPase","Buffer sudden ATP use","Creatine kinase transfers phosphate from phosphocreatine to ADP. This fast reserve is limited and is replenished during recovery.","CKM"),
    choice("ADP response","Myosin ATPase|AK1","Signal increased energy demand","Adenylate kinase turns two ADP into one ATP and one AMP. AMP stimulates glycolysis and muscle glycogen breakdown.","AK1"),
    choice("Respiration","@nadh_mm|Complex I|III / IV / V|ANT / mtCK|Myosin ATPase","Sustain ATP turnover","NADH supplies electrons, proton pumping powers ATP synthesis and nucleotide exchange supplies cytosolic ATP. This trace follows energy transfer.","ANT / mtCK")
  ],"Energy supply and demand"),
  hub("glyc_m","Muscle glycogen",muscleSource,[
    choice("Sprint","PYGM|~PGM1|"+muscleGly+"|LDHA|MCT4","Mobilize stored glucose rapidly","Ca²⁺, epinephrine and AMP favor glycogen breakdown. Lactate formation maintains the NAD⁺ supply as glycolysis accelerates.","PYGM"),
    choice("Oxidation","PYGM|~PGM1|"+muscleGly+"|MPC1/2|PDH|CS","Use glycogen aerobically","The same glycogen-derived pyruvate can supply mitochondria during aerobic work. Muscle keeps glycogen for its own use.","PDH")
  ])
];


const tcaL="CS|ACO2|IDH3|OGDH|SUCLG1/2|Complex II|FH|MDH2";
const glyL="GPI|PFK-1|ALDOB|GAPDH|PGK1|PGAM1|ENO1|PKLR";
const erL="SLC37A4|G6PC1|Glucose export";
const pepToGlc="~ENO1|~PGAM1|~PGK1|~GAPDH|~ALDOB|FBP1|~GPI|"+erL;
const pyrToGlc="VDAC|MPC1/2|PC|~MDH2|SLC25A11|MDH1|PCK1|"+pepToGlc;
const fasTurn="FASN·KS|FASN·KR|FASN·DH|FASN·ER";
const lipidL="ACACA|FASN·MAT-M|"+fasTurn+"|FASN·TE";
const sterolL="HMGCS1|HMGCR|MVK|FDFT1|SQLE";
const oxL="CPT1|CACT|CPT2|ACADVL|HADHA (ECH)|HADHA (HAD)|HADHB";
const ketoL="ACAT1|HMGCS2|HMGCL|BDH1";
const tglL="GPAM|AGPAT|LPIN1";
const ureaL="CPS1|OTC|ORNT1·out|ASS1|ASL|ARG1>urea";
const purL="PPAT|GART (GARS)|GART (GART)|PFAS|GART (AIRS)|PAICS (AIRC)|PAICS (SAICARS)|ADSL|ATIC (AICARFT)|ATIC (IMPCH)";
const pyrimL="CAD|CAD (DHOase)|DHODH|UMPS (OPRT)|UMPS (ODC)";
const liverCarb="Ch. 23 · slide 6, Fig. 23–12 • Ch. 14 · slides 35–82";
const liverN="Ch. 18 · slides 5–30 • Ch. 23 · slide 7";
const liverFat="Ch. 17 · slides 16–53 • Ch. 21 · slides 7–24, 29–51";
const liverNuc="Ch. 22 · slides 38–85";
const liverTca="Ch. 16 · slides 21–53 • Ch. 20 · slides 1–17";
const liverHubs=[
  hub("g6p","Glucose 6-P · five routes",liverCarb,[
    choice("Free glucose",erL,"Support blood glucose","Between meals, the ER receives G6P. Glucose 6-phosphatase removes the phosphate and free glucose returns to the cytosol for release to blood. The map ends before plasma membrane export.","G6PC1"),
    choice("Glycogen","PGM1|UGP2|GYS2","Build an accessible reserve","When glucose is abundant, insulin favors active glycogen synthase. G6P also stimulates the enzyme directly. UDP-glucose donates the glucosyl unit.","GYS2"),
    choice("Oxidation",glyL+"|VDAC|MPC1/2|PDH|"+tcaL,"Supply energy via pyruvate","Glycolysis produces two pyruvates per hexose. PDH supplies acetyl-CoA and the TCA cycle generates reducing equivalents for respiration. One turn illustrates the cycle, not the fate of each individual carbon.","PDH"),
    choice("Lipid synthesis",glyL+"|VDAC|MPC1/2|PDH|CS|SLC25A1|ACLY|"+lipidL,"Convert surplus carbon to lipid","With ample energy and insulin action, exported citrate supplies cytosolic acetyl-CoA. ACC makes malonyl-CoA for fatty acid synthesis. The same acetyl pool can also supply cholesterol.","ACLY"),
    choice("Pentose pathway","G6PD|PGLS|PGD|RPIA|PRPS1","Supply NADPH and ribose","NADPH use regenerates NADP⁺ and favors oxidative entry via G6PD. Ribose 5-P can form PRPP for nucleotide synthesis. NADPH and ribose demand can vary independently.","G6PD")
  ]),
  hub("pyrC","Pyruvate · liver","Ch. 14 · slides 35–40 • "+liverTca,[
    choice("Acetyl-CoA","VDAC|MPC1/2|PDH|CS","Commit pyruvate to oxidation","PDH removes one carbon as CO₂. High acetyl-CoA and NADH restrain PDH activity. Mammals cannot reverse this step to make net glucose from acetyl-CoA.","PDH"),
    choice("Oxaloacetate","VDAC|MPC1/2|PC","Replenish four-carbon intermediates","Acetyl-CoA activates biotin-dependent pyruvate carboxylase. ATP and bicarbonate supply the carboxylation that replenishes oxaloacetate.","PC"),
    choice("Glucose",pyrToGlc,"Make glucose during fasting","One illustrated route exports malate, regenerating oxaloacetate in the cytosol. PEPCK bypasses pyruvate kinase with PC. Two pyruvates and six high-energy phosphate bonds are needed per glucose.","PCK1"),
    choice("Lactate","LDH","Regenerate NAD⁺","High cytosolic NADH can favor lactate formation. When lactate arrives from working muscle, liver LDH can run in reverse to supply gluconeogenesis.","LDH"),
    choice("Alanine","ALT1","Exchange an amino group","ALT transfers an amino group from glutamate to pyruvate. The reverse direction recovers pyruvate from muscle-derived alanine.","ALT1")
  ]),
  hub("g1p","Glucose 1-P · glycogen",liverCarb,[
    choice("Storage","UGP2|GYS2","Activate the glucosyl donor","After a meal, UTP supports formation of UDP-glucose. Glycogen synthase transfers glucose into glycogen.","GYS2"),
    choice("Mobilization","@glycogen|PYGL|~PGM1|"+erL,"Release glucose between meals","Glucagon favors hepatic glycogen phosphorylase. Phosphoglucomutase connects glucose 1-P to G6P and the ER provides free glucose.","PYGL"),
    choice("Galactose","@gal|GALK1/GALT|~PGM1","Bring galactose into the hexose pool","Galactose metabolism uses UDP sugars and gives glucose 1-P. Phosphoglucomutase connects this dietary input to the G6P pool.","GALK1/GALT")
  ],"Storage and mobilization"),
  hub("f6p","Fructose 6-P · liver switch","Ch. 14 · regulation of glycolysis and gluconeogenesis • Ch. 23 · liver",[
    choice("Glycolysis","PFK-1|ALDOB|GAPDH|PGK1|PGAM1|ENO1|PKLR","Commit carbon to glycolysis","AMP and fructose 2,6-bisphosphate favor PFK-1. High ATP and citrate restrain it. In fed liver, insulin favors production of fructose 2,6-bisphosphate.","PFK-1"),
    choice("Gluconeogenesis","@fbp|FBP1|~GPI|"+erL,"Bypass the PFK-1 step","During fasting, glucagon lowers hepatic fructose 2,6-bisphosphate. This relieves inhibition of FBPase-1, provided AMP is also low. Hydrolysis releases phosphate without recovering ATP.","FBP1")
  ],"Reciprocal control"),
  hub("gap","GA3P · liver cytosol","Ch. 14 · glycolysis and pentose phosphate pathway • Ch. 20 · gluconeogenesis",[
    choice("Pyruvate","GAPDH|PGK1|PGAM1|ENO1|PKLR","Run lower glycolysis","One glyceraldehyde 3-phosphate (GAP) yields two ATP, one NADH and one pyruvate in the payoff phase. This count starts after the ATP investment.","GAPDH"),
    choice("Hexose","~ALDOB|FBP1|~GPI|"+erL,"Join a second triose","During gluconeogenesis GAP condenses with DHAP. Fructose 1,6-bisphosphatase then removes phosphate, allowing hexose carbon to return to glucose.","FBP1"),
    choice("Ribose","~TKT·2>xu5p|~RPE|RPIA|PRPS1","Supply ribose without making extra NADPH","When ribose demand exceeds NADPH demand, the nonoxidative reactions can run in reverse. The trace follows one pentose arm. Together two fructose 6-P and one GAP can supply three ribose 5-P.","TKT·2"),
    choice("Lipid backbone","~TPI1|GPD1|"+tglL+"|DGAT","Redirect a triose into glycerolipids","Isomerization gives DHAP, which NADH can reduce to glycerol 3-phosphate. This is a different compound from glyceraldehyde 3-phosphate.","GPD1")
  ]),
  hub("dhap","DHAP · liver","Ch. 14 · slides 23–44 • Ch. 21 · slides 38–42",[
    choice("Glycolysis","TPI1|GAPDH|PGK1|PGAM1|ENO1|PKLR","Run the payoff reactions","Triose phosphate isomerase supplies GAP. Together with the GAP produced directly by aldolase, it allows both halves of a hexose to generate ATP.","TPI1"),
    choice("Glycerol lipids","GPD1|"+tglL+"|DGAT","Make a glycerol backbone","NADH-dependent reduction produces glycerol 3-P. With acyl-CoA available, this backbone can enter triacylglycerol synthesis.","GPD1"),
    choice("Hexose","~ALDOB|FBP1|~GPI|"+erL,"Recombine two three-carbon units","Aldolase combines DHAP and GAP. FBPase-1 bypasses PFK-1 when AMP and fructose 2,6-BP are low.","FBP1")
  ]),
  hub("fru","Dietary fructose","Ch. 14 · slide 44 • Ch. 21 · slides 38–42",[
    choice("GAP arm","KHK|ALDOB·F1P>gap|GAPDH|PGK1|PGAM1|ENO1|PKLR","Supply lower glycolysis","Hepatic aldolase B releases glyceraldehyde. Triose kinase phosphorylates it to GAP. This entry bypasses PFK-1.","ALDOB·F1P"),
    choice("DHAP arm","KHK|ALDOB·F1P|GPD1|"+tglL+"|DGAT","Provide a glycerol backbone","The same cleavage gives DHAP. It can supply glycerol 3-P if esterification is favored, or exchange with GAP.","GPD1")
  ],"Paired products"),
  hub("pg3","3-Phosphoglycerate","Ch. 14 · slides 25–35 • Ch. 22 · slides 22–36",[
    choice("Pyruvate","PGAM1|ENO1|PKLR","Finish glycolysis","PEP formation precedes transfer of phosphate to ADP. Fructose 1,6-BP supplies feed-forward activation of liver pyruvate kinase.","PKLR"),
    choice("Serine","PHGDH|SHMT","Supply serine and glycine","Oxidation of 3-PG initiates serine synthesis. Serine can supply glycine and a one-carbon unit to tetrahydrofolate.","PHGDH")
  ]),
  hub("r5p","Ribose 5-P","Ch. 14 · slides 51–56 • "+liverNuc,[
    choice("PRPP","PRPS1|"+purL,"Build a purine nucleotide","ATP activates ribose 5-P as PRPP. Purine ring atoms are assembled on this sugar. IMP is the common precursor of AMP and GMP.","PRPS1"),
    choice("Recycle carbon","TKT|TALDO1|TKT·2","Return pentoses to glycolysis","When NADPH demand exceeds ribose demand, carbon can return as fructose 6-P and GAP. The overall rearrangement uses one ribose 5-P and two xylulose 5-P.","TKT")
  ]),
  hub("ru5p","Ribulose 5-P · pentose pool","Ch. 14 · pentose phosphate pathway",[
    choice("Ribose","RPIA|PRPS1","Provide ribose for nucleotides","Isomerization makes ribose 5-P. Conversion to PRPP supports synthesis or salvage when nucleotide demand is high.","RPIA"),
    choice("Xylulose","RPE|TKT|TALDO1|TKT·2","Reconnect to glycolysis","When NADPH demand exceeds ribose demand, epimerase supplies xylulose 5-P. Two xylulose 5-P and one ribose 5-P yield two fructose 6-P and one GAP.","RPE")
  ]),
  hub("acoa","Acetyl-CoA · matrix",liverTca+" • Ch. 17 · slides 49–53",[
    choice("TCA cycle",tcaL,"Oxidize acetyl units","Oxaloacetate accepts an acetyl group. Citrate formation begins a turn that regenerates oxaloacetate and supplies NADH, reduced Q and a nucleoside triphosphate.","CS"),
    choice("Ketones","@acoaB|"+ketoL,"Export fuel during prolonged fasting","β-Oxidation supplies acetyl-CoA. When oxaloacetate is drawn toward glucose production, more acetyl units can enter ketogenesis. High mitochondrial NADH favors β-hydroxybutyrate.","HMGCS2"),
    choice("Citrate export","CS|SLC25A1|ACLY","Transfer acetyl units to the cytosol","Acetyl-CoA cannot cross the inner membrane directly. Citrate carries the acetyl unit, and ATP-citrate lyase recovers it for biosynthesis.","SLC25A1")
  ]),
  hub("citrate","Citrate · matrix",liverTca+" • Ch. 21 · slides 29–31",[
    choice("TCA cycle","ACO2|IDH3|OGDH|SUCLG1/2|Complex II|FH|MDH2","Continue oxidation","ADP favors oxidative flux through isocitrate dehydrogenase. Abundant ATP and NADH restrain the cycle.","IDH3"),
    choice("Cytosol","SLC25A1|ACLY|"+lipidL,"Support fatty acid synthesis","Exported citrate supplies acetyl-CoA and activates ACC. It also strengthens ATP inhibition of PFK-1. These two signals coordinate glycolysis and lipid synthesis.","ACACA")
  ]),
  hub("oaa","Oxaloacetate · matrix",liverTca,[
    choice("Citrate","CS|ACO2|IDH3","Accept an acetyl group","Citrate synthase needs both oxaloacetate and acetyl-CoA. Removing oxaloacetate for biosynthesis can limit condensation unless intermediates are replenished.","CS"),
    choice("Glucose","~MDH2|SLC25A11|MDH1|PCK1|"+pepToGlc,"Export carbon as malate","Oxaloacetate cannot cross the inner membrane directly. Its reduction allows malate export and cytosolic oxidation supplies NADH.","MDH2"),
    choice("Aspartate","GOT2|Citrin · SLC25A13","Connect carbon and nitrogen","Transamination of oxaloacetate produces aspartate. Citrin exchanges mitochondrial aspartate for cytosolic glutamate plus a proton.","GOT2")
  ]),
  hub("malC","Malate · cytosol","Ch. 20 · slides 1–17 • Ch. 21 · slides 25–31",[
    choice("Glucose","MDH1|PCK1|"+pepToGlc,"Supply oxaloacetate and NADH","During gluconeogenesis, malate oxidation generates the oxaloacetate required for PEP formation and replenishes cytosolic NADH.","MDH1"),
    choice("NADPH","ME1|VDAC|MPC1/2|PC","Support the citrate–pyruvate shuttle","Malic enzyme yields pyruvate, CO₂ and NADPH. Pyruvate can return to the matrix. Cytosolic NADPH supports reductive synthesis.","ME1")
  ]),
  hub("scoa","Succinyl-CoA","Ch. 16 · slides 21–49 • Ch. 17 · slide 36 • Ch. 22",[
    choice("TCA cycle","SUCLG1/2|Complex II|FH|MDH2","Conserve thioester energy","Succinyl-CoA synthetase couples cleavage of a thioester to substrate-level phosphorylation, producing GTP or ATP.","SUCLG1/2"),
    choice("Heme","ALAS1","Enter porphyrin synthesis","Glycine and succinyl-CoA supply δ-aminolevulinate. Heme feedback limits hepatic ALAS1. Later porphyrin reactions are condensed.","ALAS1")
  ]),
  hub("nadph","NADPH · liver cytosol","Ch. 14 · pentose phosphate pathway • Ch. 21 · lipids • Ch. 22 · nucleotides",[
    choice("Fatty acids","FASN·KR|FASN·DH|FASN·ER","Reduce a growing fatty acid","Each of seven elongation cycles uses two NADPH. Making palmitate from an acetyl primer and seven malonyl units therefore consumes fourteen NADPH."),
    choice("Sterols","HMGCR|MVK|FDFT1|SQLE","Make mevalonate","HMG-CoA reductase consumes two NADPH to convert cytosolic HMG-CoA to mevalonate. Later reactions build the sterol skeleton.","HMGCR"),
    choice("DNA precursors","RRM1/2|TYMS","Supply electrons for ribose reduction","NADPH replenishes reduced thioredoxin or glutaredoxin through redox systems. These proteins supply electrons to ribonucleotide reductase. The map condenses the relay.","RRM1/2")
  ],"Uses of reducing power"),
  hub("acoaC","Acetyl-CoA · cytosol",liverFat,[
    choice("Fatty acids",lipidL,"Build a fatty acid","Citrate stimulates ACC, while energy stress activates AMPK and inhibits ACC. Malonyl-CoA supplies two-carbon extensions and inhibits CPT1.","ACACA"),
    choice("Cholesterol",sterolL,"Make a sterol through mevalonate","Cytosolic HMG-CoA reductase uses NADPH to make mevalonate. Sterol feedback restrains synthesis. Mitochondrial HMG-CoA instead supports ketogenesis.","HMGCR")
  ]),
  hub("fasAcyl","Fatty acid synthesis · FASN","Ch. 21 · slides 7–24 • Ch. 17 · β-oxidation",[
    choice("One turn","@fasKS|"+fasTurn,"Extend the chain by two carbons","KS joins the growing chain to two carbons from malonyl-ACP, releasing CO₂. KR reduces the keto group, DH removes water, and ER reduces the double bond. Each reduction uses one NADPH.","FASN·KS"),
    choice("Loading","@acoaC|FASN·MAT-A|FASN·Transfer","Load the two-carbon primer","The MAT domain transfers an acetyl group to ACP. The primer moves to KS, freeing ACP to receive a malonyl group. Each later turn starts with a longer acyl group on KS.","FASN·MAT-A"),
    choice("Palmitate","@acoaC|"+lipidL,"Release palmitate after seven turns","C₂ → C₄ → C₆ → C₈ → C₁₀ → C₁₂ → C₁₄ → C₁₆. The map shows one of seven turns. Together they use 14 NADPH. ACC uses 7 ATP to supply seven malonyl units. At C₁₆, TE releases palmitate.","FASN·TE"),
    choice("β-Oxidation","@facoaM|ACADVL|HADHA (ECH)|HADHA (HAD)|HADHB>facoaShort","Shorten the chain by two carbons","In mitochondria, oxidation, hydration, oxidation and thiolysis release acetyl-CoA. CoA carries the chain during oxidation. Cytosolic synthesis uses ACP and two NADPH per turn.","HADHB")
  ],"Fatty acid synthesis and breakdown"),
  hub("palCoA","Fatty acyl-CoA",liverFat,[
    choice("β-Oxidation",oxL,"Release acetyl-CoA","Low malonyl-CoA permits CPT1 activity. The carnitine shuttle delivers the acyl group to the matrix. One β-oxidation round releases acetyl-CoA and a shortened acyl chain.","CPT1"),
    choice("Storage",tglL+"|DGAT","Esterify fatty acids as TAG","Acyl-CoA supplies fatty acyl chains. Phosphatidate is dephosphorylated and DGAT adds the last chain. Liver TAG can be stored or packaged into VLDL.","DGAT"),
    choice("Membranes",tglL+"|CHPT1","Build phosphatidylcholine","The diacylglycerol branch accepts a phosphocholine head group from CDP-choline. This branch supplies membrane phospholipid.","CHPT1"),
    choice("Sterol ester","SOAT2","Esterify cholesterol","SOAT2 transfers an acyl group from acyl-CoA to cholesterol, creating a hydrophobic ester suited to storage and lipoprotein assembly.","SOAT2")
  ]),
  hub("g3p","Glycerol 3-P · liver",liverFat+" • Ch. 14 · gluconeogenesis",[
    choice("Glucose","@glyc|GK|~GPD1|~ALDOB|FBP1|~GPI|"+erL,"Use the glycerol released by lipolysis","Liver glycerol kinase supplies glycerol 3-P. Oxidation yields DHAP. Two triose phosphates can combine in gluconeogenesis to give a hexose.","GK"),
    choice("TAG",tglL+"|DGAT","Construct a storage lipid","Glycerol 3-P contributes the three-carbon backbone. Successive acyl transfers and removal of phosphate form DAG, then TAG.","DGAT"),
    choice("Membrane",tglL+"|CHPT1","Construct a membrane lipid","DAG can accept phosphocholine from CDP-choline. Its glycerol backbone and two acyl chains remain in phosphatidylcholine.","CHPT1")
  ]),
  hub("tag","Triacylglycerol · liver",liverFat,[
    choice("Mobilization","ATGL|ACSL1|"+oxL,"Recover and activate fatty acids","The diagram groups sequential lipase reactions into a single hydrolysis step. Acyl-CoA synthetase activates a released fatty acid. CPT1 controls mitochondrial entry.","ACSL1"),
    choice("Re-esterification","ATGL|ACSL1|"+tglL+"|DGAT","Return an acyl chain to storage","With glycerol 3-P available, activated fatty acids can return to TAG. This pathway consumes energy during fatty acid activation.","GPAM")
  ]),
  hub("facoaM","β-Oxidation · matrix",liverFat,[
    choice("Acetyl unit","ACADVL|HADHA (ECH)|HADHA (HAD)|HADHB|"+ketoL,"Release a two-carbon fragment","After oxidation, hydration and a second oxidation, thiolase releases acetyl-CoA. Fasting liver can channel it into ketogenesis.","HADHB"),
    choice("Shorter chain","ACADVL|HADHA (ECH)|HADHA (HAD)|HADHB>facoaShort|β-Ox cycle","Repeat with two fewer carbons","The second product is an acyl-CoA shortened by two carbons. A saturated even-chain C₄ substrate gives two acetyl-CoA in the last round.","β-Ox cycle")
  ],"Paired products"),
  hub("dag","Diacylglycerol","Ch. 21 · slides 38–42",[
    choice("TAG","DGAT","Add another acyl chain","With acyl-CoA available, DGAT adds a third chain. The neutral lipid can enter a droplet or a lipoprotein."),
    choice("Phospholipid","CHPT1","Add a polar head group","CDP-choline supplies phosphocholine. The resulting amphipathic lipid is suited to a membrane bilayer.")
  ]),
  hub("chol","Cholesterol","Ch. 21 · slides 51–73",[
    choice("Bile acids","CYP7A1","Convert sterol for digestion","Cholesterol 7α-hydroxylase initiates the classical bile acid pathway. Bile acids aid lipid digestion and feed back on synthesis."),
    choice("Esters","SOAT2","Store or transport sterol","Esterification masks the free hydroxyl group. Cholesteryl esters can be stored or packaged into lipoproteins.")
  ]),

  hub("ile","Branched-chain carbon","Ch. 18 · amino acid carbon skeletons",[
    choice("Valine","@val|BCKDH·Val|PCC / MUT|SUCLG1/2","Glucogenic carbon","Muscle can convert valine to α-ketoisovalerate (KIV). In liver, KIV loses two carbons as CO₂ to form propionyl-CoA. Biotin and vitamin B₁₂ support conversion to succinyl-CoA.","PCC / MUT"),
    choice("Leucine","@leu|BCKDH·Leu>acac|BDH1","Ketogenic carbon","After extrahepatic transamination of leucine, the liver can oxidize α-ketoisocaproate (KIC) to acetyl-CoA and acetoacetate. Neither supports net glucose formation in mammals.","BCKDH·Leu"),
    choice("Ile → succinyl-CoA","BCKDH·Ile|PCC / MUT","Recover the glucogenic portion","The keto acid derived from isoleucine (KMV) yields propionyl-CoA and acetyl-CoA. The propionyl group enters the TCA pool as succinyl-CoA.","PCC / MUT"),
    choice("Ile → acetyl-CoA","BCKDH·Ile>acoaB","Recover the ketogenic portion","The liver can oxidize KMV from isoleucine to acetyl-CoA and propionyl-CoA. The acetyl unit accounts for the ketogenic portion.")
  ],"Carbon classes across tissues"),
  hub("fumC","Fumarate · cytosol","Ch. 18 · urea cycle and aromatic amino acids",[
    choice("Urea cycle","@argsucc|ASL>fumC","Recover aspartate carbon","Argininosuccinate cleavage releases fumarate. The four-carbon skeleton can return to aspartate through malate and oxaloacetate.","ASL"),
    choice("Aromatic amino acids","@phe|PAH|TAT","Recover phenylalanine carbon","Hydroxylation converts phenylalanine to tyrosine. Subsequent breakdown yields fumarate and acetoacetate. The map follows the glucogenic product.","PAH"),
    choice("Aspartate","@fumM2|FH·c|MDH1|GOT1","Return carbon to the urea cycle","Follow the second map label for cytosolic fumarate. Fumarase gives malate. Oxidation and transamination regenerate aspartate, which can donate nitrogen to the urea cycle.","FH·c")
  ],"Sources and return route"),
  hub("gluM","Glutamate · matrix",liverN,[
    choice("Urea nitrogen","GLUD1>nh4M|"+ureaL,"Release ammonium for disposal","Glutamate dehydrogenase releases NH₄⁺. CPS1 introduces this nitrogen into carbamoyl phosphate. The second urea nitrogen comes from aspartate.","CPS1"),
    choice("Carbon skeleton","GLUD1|OGDH|SUCLG1/2|Complex II|FH|MDH2","Recover 2-oxoglutarate","Oxidative deamination also returns the carbon skeleton to the TCA cycle. Removing the amino group does not discard the carbon.","GLUD1"),
    choice("N-acetylglutamate","NAGS","Activate the urea cycle","NAGS combines glutamate and acetyl-CoA. Arginine activates NAGS and the product is an essential allosteric activator of CPS1.","NAGS")
  ],"Nitrogen, carbon and regulation"),
  hub("gluC","Glutamate · cytosol",liverN+" • Ch. 22",[
    choice("Glutamine","GLUL","Capture free ammonium","Glutamine synthetase consumes ATP to incorporate ammonium into glutamate. Glutamine carries nitrogen and supplies amide groups."),
    choice("Aspartate","GOT1|ADSS|ADSL·A","Donate nitrogen through aspartate","GOT1 transfers the amino group to oxaloacetate. Aspartate can donate it during AMP synthesis while the remaining carbon exits as fumarate.","GOT1"),
    choice("Proline","ALDH18A1/PYCR1","Supply a five-carbon amino acid","In this example, glutamate enters mitochondria. P5C synthase and PYCR1 produce proline, which can return to the cytosol."),
    choice("Glutathione","GCL / GSS","Build a redox buffer","Glutamate, cysteine and glycine form glutathione in two ATP-dependent ligations. NADPH is used later to regenerate reduced glutathione.")
  ]),
  hub("glnC","Glutamine · amide nitrogen",liverN+" • Ch. 22",[
    choice("Urea","@glnM|GLS>nh4M|"+ureaL,"Dispose of amide nitrogen","In the mitochondrial pool, glutaminase releases the amide nitrogen as ammonium. CPS1 directs it toward urea. This trace begins after mitochondrial entry.","GLS"),
    choice("Purines",purL,"Supply purine ring nitrogen","PPAT transfers amide nitrogen to PRPP at the committed step. Another glutamine donates a second nitrogen later through PFAS.","PPAT"),
    choice("Pyrimidines","CAD (CPS2)|"+pyrimL,"Build the ring before adding ribose","Cytosolic CPS2 in CAD uses glutamine. Mitochondrial CPS1 uses free ammonia for the urea cycle. These carbamoyl phosphate pools serve different roles.","CAD (CPS2)"),
    choice("Asparagine","ASNS","Amidate aspartate","Asparagine synthetase uses ATP and glutamine to amidate the side chain of aspartate.")
  ]),
  hub("aspC","Aspartate · cytosol",liverN+" • Ch. 22",[
    choice("Urea","@aspUrea|ASS1|ASL|ARG1>urea","Supply the second urea nitrogen","Citrulline receives aspartate nitrogen at ASS1. ASL releases the four-carbon skeleton as fumarate. Arginase frees urea.","ASS1"),
    choice("Pyrimidine",pyrimL,"Supply most of the pyrimidine ring","Aspartate contributes three carbons and one nitrogen. Carbamoyl phosphate supplies the remaining two ring atoms.","CAD"),
    choice("AMP","ADSS|ADSL·A","Aminate IMP","Aspartate supplies the exocyclic amino group of AMP. Formation of adenylosuccinate uses GTP and its cleavage releases fumarate.","ADSS"),
    choice("Asparagine","ASNS","Retain the carbon skeleton","ATP supports addition of an amide nitrogen from glutamine to the side-chain carboxyl group of aspartate.")
  ]),
  hub("argsucc","Argininosuccinate",liverN,[
    choice("Urea","ASL|ARG1>urea","Release both nitrogens together","Arginase hydrolyzes arginine to urea and ornithine. One urea nitrogen entered through CPS1, the other through aspartate.","ARG1"),
    choice("Ornithine","ASL|ARG1|ORNT1·in|OTC","Recycle the carrier","Ornithine returns to the matrix. OTC transfers the carbamoyl group to it, forming citrulline for another turn.","ORNT1·in"),
    choice("Fumarate","ASL>fumC","Recover the aspartate skeleton","Fumarate can hydrate to malate and return to oxaloacetate. The map shows the same cytosolic fumarate pool again near malate.","ASL")
  ],"Paired products and recycling"),
  hub("ser","Serine · carbon transfer","Ch. 18 · slides 37–41 • Ch. 22 · slides 22–36, 73",[
    choice("One-carbon pool","SHMT>mthf|TYMS","Donate a unit for dTMP","SHMT transfers a one-carbon unit to tetrahydrofolate. Thymidylate synthase uses the resulting methylene-THF to methylate dUMP.","TYMS"),
    choice("Glycine","SHMT|GCL / GSS","Supply glutathione","Glycine is the two-carbon product of SHMT. Glutathione synthetase attaches it to γ-glutamylcysteine.","SHMT"),
    choice("Cysteine","CBS / CTH|GCL / GSS","Supply the reactive thiol","Serine supplies the carbon skeleton and homocysteine supplies sulfur. The resulting cysteine gives glutathione its redox-active thiol.","CBS / CTH"),
    choice("Pyruvate","SDS|VDAC|MPC1/2|PC","Recover glucogenic carbon","Serine dehydratase releases ammonium and gives pyruvate. Carboxylation can then direct the carbon toward glucose production.","SDS")
  ]),
  hub("prpp","PRPP · activated ribose",liverNuc,[
    choice("New purine",purL,"Assemble the ring on ribose","Glutamine donates nitrogen at PPAT. Purine nucleotides feed back on this early committed step. IMP is the first complete purine nucleotide.","PPAT"),
    choice("Pyrimidine","UMPS (OPRT)|UMPS (ODC)","Attach an assembled ring","Orotate accepts the phosphoribosyl group from PRPP. Decarboxylation of OMP then produces UMP.","UMPS (OPRT)"),
    choice("Salvage","HPRT1","Reuse hypoxanthine","HPRT joins an existing purine base to the phosphoribosyl group. This avoids the energy cost of assembling a new purine ring.")
  ]),
  hub("imp","IMP · purine branch",liverNuc,[
    choice("AMP","ADSS|ADSL·A","Use GTP to build AMP","Aspartate donates nitrogen and GTP supplies energy. AMP feeds back on adenylosuccinate synthetase.","ADSS"),
    choice("GMP","IMPDH|GMPS","Use ATP to build GMP","IMP dehydrogenase makes XMP. GMP synthetase uses glutamine and ATP. GMP feeds back on the oxidative branch.","IMPDH"),
    choice("Urate","NT5C|PNP|XDH·1|XDH·2","Degrade the purine ring system","After phosphate and ribose removal, hypoxanthine is oxidized through xanthine to urate, the final human purine degradation product.","XDH·1")
  ]),
  hub("hyp","Hypoxanthine",liverNuc,[
    choice("Salvage","HPRT1","Return to IMP","HPRT uses PRPP to return hypoxanthine to the nucleotide pool. Salvage conserves the preformed base."),
    choice("Oxidation","XDH·1|XDH·2","End at urate","Xanthine oxidoreductase catalyzes successive oxidations. Humans lack functional uricase.","XDH·2")
  ]),
  hub("udp","Pyrimidine nucleotide turnover",liverNuc,[
    choice("From UMP","@ump|CMPK1","Activate UMP","A nucleotide kinase transfers phosphate from ATP to UMP, supplying UDP to both ribonucleotide and deoxyribonucleotide pathways."),
    choice("Breakdown","@dtmp|DPYD / DPYS","Recover thymine carbon","Thymidine nucleotide degradation releases thymine. Reduction, ring opening and further processing yield β-aminoisobutyrate. This branch starts downstream of dTMP synthesis."),
    choice("CTP","NME1|CTPS1","Supply ribonucleotides","UTP accepts an amide nitrogen from glutamine to form CTP. CTP inhibits its own synthesis.","CTPS1"),
    choice("dTMP","RRM1/2|TYMS","Supply DNA precursors","Ribonucleotide reductase reduces the diphosphate. The condensed route passes through dUMP, which accepts a one-carbon unit from methylene-THF.","RRM1/2")
  ],"Synthesis and degradation"),
  hub("amp","AMP · purine supply",liverNuc,[
    choice("From IMP","@imp|ADSS|ADSL·A","Use a newly built purine ring","Adenylosuccinate synthetase uses GTP and aspartate. Lyase releases fumarate and leaves the amino group on AMP.","ADSS"),
    choice("From adenine","@ade|APRT","Recover a preformed base","APRT transfers the activated ribose phosphate of PRPP to free adenine, bypassing construction of the purine ring.")
  ],"Two routes to AMP"),
  hub("atpM","ATP · oxidative phosphorylation","Ch. 19-I · oxidative phosphorylation",[
    choice("Oxygen reduction","@nadhM|Complex I|Complex III|Complex IV","Build a proton gradient","NADH supplies electrons that reach oxygen via Q and cytochrome c. Complexes I, III and IV pump protons from matrix to intermembrane space.","Complex IV"),
    choice("ATP export","@hIMS|ATP synthase|ANT","Use the gradient and export ATP","Protons return through ATP synthase. The adenine nucleotide translocase exchanges matrix ATP for cytosolic ADP. The two processes draw on the proton-motive force.","ANT")
  ],"Energy coupling"),
  hub("qh2","Ubiquinone pool","Ch. 19-I • Ch. 22 · slides 52–56",[
    choice("NADH","@nadhM|Complex I|Complex III|Complex IV","Enter through complex I","Electrons from NADH reduce Q. Complexes I, III and IV pump protons. Oxygen receives the electrons at complex IV.","Complex I"),
    choice("Succinate","@succ|Complex II>qh2|Complex III|Complex IV","Enter through complex II","Succinate oxidation reduces enzyme-bound FAD, then Q. Complex II does not pump protons, so this route bypasses one proton pump.","Complex II"),
    choice("Pyrimidines","@dho|DHODH>qh2|Complex III|Complex IV","Connect nucleotide synthesis to respiration","Mitochondrial dihydroorotate dehydrogenase transfers electrons to Q while producing orotate. The downstream respiratory chain reoxidizes QH₂.","DHODH")
  ],"Electron sources")
];
const fateLibrary={liver:liverHubs,muscle:muscleHubs,plantLeaf:leafHubs,c4Leaf:c4Hubs,camLeaf:camHubs,plantSeed:seedHubs};


// A step can follow a co-substrate or a second product. "links" alone
// carries no direction, so describe non-primary products explicitly.
function resolveFateRoute(h,c) {
  const terms=c.via.split("|");
  let from=terms[0].startsWith("@")?terms.shift().slice(1):h.node;
  const trace=terms.map(term=>{
    const [name,out]=term.split(">"),rev=name.startsWith("~"),code=rev?name.slice(1):name;
    const i=reactions.findIndex(r=>r.code===code),r=reactions[i];
    if(!r || (rev && !r.rev))throw Error("Invalid reaction direction for "+term);
    const products=[r.to,r.output];
    if(code==="GDC / SHMT")products.push("nh4M","nadhM_p");
    const substrates=[r.from,r.input,...(r.links||[]).filter(id=>!products.includes(id))];
    // Muscle aldolase and triose isomerase share a single arrow.
    if(code==="ALDOA / TPI")substrates.push("dhap_m");
    const [start,end]=rev?[products,substrates]:[substrates,products];
    const to=out||end[0];
    if(!nodes[from] || !nodes[to] || !start.includes(from) || !end.includes(to))
      throw Error("Disconnected route "+h.title+" / "+c.label+" at "+from+" → "+code+" → "+to);
    const step={i,code,from,to,rev};
    from=to;
    return step;
  });
  if(c.gate && !trace.some(s=>s.code===c.gate))throw Error("Missing control step "+c.gate);
  return trace;
}

// The readout names partners when a trace follows a cofactor or side arm.
// The reaction card retains the full equation, stoichiometry and mechanism.
function branchStepText(s,label){
  const r=reactions[s.i];
  if(r.readout)return r.readout;
  if(r.code==="HADHB")return "β-Ketoacyl-CoA + CoA-SH → acetyl-CoA + acyl-CoA (Cₙ₋₂)";
  if(r.code==="ALDOA / TPI" && s.from==="dhap_m")return "DHAP → GAP";
  if(r.code==="ATP synthase" || r.code==="CF₀CF₁" || r.code==="CF₀CF₁ (M)")return "Proton flow drives ADP + Pᵢ → ATP";
  if(r.code==="PSI Cyclic / CF₁")return "Cyclic electron flow drives ATP synthesis";
  if(r.code==="III / IV / V")return "QH₂ oxidation drives ATP synthesis";
  if(["seed_pmf","c3_pmf","camProtons","hGradL","c4_pmf"].includes(s.to))return label(s.from)+" oxidation builds Δp";
  if(r.code==="RRM1/2" && s.from==="nadph")return "NADPH supports UDP reduction via redox proteins";
  const partners=s.rev?[r.to,r.output]:[r.from,r.input];
  const inputs=[...new Set([s.from,...partners.filter(Boolean)])];
  if(s.code==="Rubisco")return "RuBP + CO₂ → 2 × 3-PG";
  if(s.code==="GDC / SHMT")return "2 glycine → serine + CO₂ + NH₄⁺ + NADH";
  return inputs.map(label).join(" + ")+" → "+label(s.to);
}

const fateAliases={
  liver:{fasKS:"fasAcyl",fasMal:"fasAcyl",fasKeto:"fasAcyl",fasHydroxy:"fasAcyl",fasEnoyl:"fasAcyl",mcoa:"fasAcyl",val:"ile",leu:"ile",fumM2:"fumC",glyc:"g3p",ade:"amp",ump:"udp",dtmp:"udp",facoaShort:"facoaM",pal:"palCoA",hIMS:"atpM",glc:"glucose",acoaB:"acoa",aspUrea:"aspC",glnM:"glnC",pyr:"pyrC",citC:"citrate",glycogen:"g1p",fbp:"f6p",arg:"argsucc"},
  muscle:{glc_b:"glucose",glc_m:"glucose",pyr_mm:"pyr_mc"},
  plantLeaf:{h2oL:"pqh2",hGradL:"pqh2",adpg:"starch",pg3S:"rubp",pyrM:"pyrC_p",gapC:"dhapC",dhapS:"gapS",nh4M:"nh4S_leaf"},
  c4Leaf:{mal_ms:"mal_bs",dhap_bs_c4:"gap_bs"},camLeaf:{camMalNight:"camAcid",camMalDay:"camAcid"},plantSeed:{nadh_s:"qh2_s",seed_pmf:"qh2_s",glyc_s:"tag_s"}
};
function fateEntry(id){
  const key=fateAliases[activeSceneId]?.[id]||id;
  if(key==="glucose")return {node:key,title:"Glucose · energy balance"};
  return fateLibrary[activeSceneId]?.find(h=>h.node===key);
}
// Resolve indexes after scene activation so cloned reactions and routes
// always refer to the same scene. Prefer a short, outgoing path for a node.
const fateIndexCache=new Map();
function fateIndex(){
  if(fateIndexCache.has(activeSceneId))return fateIndexCache.get(activeSceneId);
  const steps=new Map(),metabolites=new Map();
  const add=(map,id,entry)=>{
    if(!map.has(id) || entry.score<map.get(id).score)map.set(id,entry);
  };
  for(const h of fateLibrary[activeSceneId]){
    h.choices.forEach((c,variant)=>{
      const path=resolveFateRoute(h,c);
      path.forEach((s,k)=>{
        const entry={topic:h.node,title:h.title,variant,k,score:path.length};
        add(metabolites,s.from,entry);
        add(metabolites,s.to,{...entry,score:path.length+50});
        // Side participants join at this reaction even if the pulse
        // follows the other product or the principal substrate.
        const r=reactions[s.i];
        for(const id of [r.from,r.to,r.input,r.output,...(r.links||[])].filter(Boolean)){
          add(metabolites,id,{...entry,score:path.length+100});
        }
        // The synthase has its own walkthrough. Keep its reaction cards
        // linked to that view even when the NADPH route is shorter.
        const dedicated=r.proteinKey==="FASN" && h.node==="fasAcyl";
        add(steps,s.code,dedicated ? {...entry,score:0} : entry);
      });
    });
  }
  const result={steps,metabolites};
  fateIndexCache.set(activeSceneId,result);
  return result;
}
function traceLink(entry){
  if(!entry || fuel?.topic?.node===entry.topic)return "";
  return '<button type="button" class="fuel-link fate-node" data-fate-open="'+entry.topic+'" data-variant="'+entry.variant+'" data-start="'+entry.k+'">Trace in context · '+entry.title+' →</button>';
}
function fateNodeLink(id){
  if(guidedTour)return "";
  const h=fateEntry(id);
  if(!h)return traceLink(fateIndex().metabolites.get(id));
  if(fuel && (fuel.topic?.node||"glucose")===h.node)return "";
  return '<button class="fuel-link fate-node" type="button" data-fate-open="'+h.node+'">Explore fates · '+h.title+' →</button>';
}
function fateOptions(){
  const list=fateLibrary[activeSceneId];
  const group=(title,items)=>'<optgroup label="'+title+'">'+items.map(h=>'<option value="'+h.node+'">'+h.title+'</option>').join("")+'</optgroup>';
  let html=isFuelScene(activeSceneId)?'<option value="glucose">Glucose · energy balance</option>':"";
  const groupsByScene={
    liver:[["Carbohydrates","g6p"],["Mitochondria","acoa"],["Reducing power & lipids","nadph"],["Amino acids & nitrogen","ile"],["Nucleotides","prpp"],["Respiration","atpM"]],
    plantLeaf:[["Carbon fixation","gapS"],["Sugar partitioning","starch"],["Energy & assimilation","pyrC_p"]]
  };
  const sections=groupsByScene[activeSceneId]||[["Explore by metabolite",list[0].node]];
  for(const [i,[label,start]] of sections.entries()){
    const end=sections[i+1]?.[1];
    html+=group(label,list.slice(list.findIndex(h=>h.node===start),end?list.findIndex(h=>h.node===end):list.length));
  }
  return html;
}
function selectFateTopic(id,key="high",variant=0,start=0){
  if(!fuel)return;
  if(selection)closePopup();
  cancelAnimationFrame(fuel.frame);
  for(const el of Object.values(nodeLabels))el.classList.remove("fate-current");
  const list=fateLibrary[activeSceneId];
  const h=id==="glucose" && isFuelScene(activeSceneId)?null:list.find(item=>item.node===id)||list[0];
  fuel.topic=h;
  fuelPanel.querySelector("#fateTopic").value=h?.node||"glucose";
  fuelPanel.classList.toggle("branch-panel",!!h);
  const tabs=fuelPanel.querySelector(".fuel-tabs"),notes=fuelPanel.querySelector(".fuel-notes");
  notes.open=false;
  const balance=fuelPanel.querySelector(".fate-balance");
  balance.hidden=h?.kind!==calvinLabel;
  tabs.classList.toggle("calvin-tabs",!balance.hidden);
  const jumps=fuelPanel.querySelector(".fate-jumps");
  jumps.replaceChildren();
  if(!h){
    const routes=glucoseRoutes[activeSceneId],codes=new Set(Object.values(routes).flat());
    const ids=new Set(reactions.filter(r=>codes.has(r.code)).flatMap(r=>[r.from,r.to]));
    if(routes.redox){ids.add("citC");ids.add("nadph");}else ids.add("dhap_m");
    Object.assign(fuel,{routes,codes,ids,trace:null});
    tabs.setAttribute("aria-label","Cell conditions");
    tabs.innerHTML=Object.keys(routes).map(k=>'<button type="button" data-fuel-case="'+k+'">'+fuelCases[k].label+'</button>').join("");
    notes.innerHTML=fuel.glucoseNotes;
    chooseFuelCase(routes[key]?key:"high");
    return;
  }
  fuel.variants=h.choices.map(c=>resolveFateRoute(h,c));
  const paths=fuel.variants.flat();
  fuel.codes=new Set(paths.map(s=>s.code));
  fuel.ids=new Set(paths.flatMap(s=>[s.from,s.to]));
  tabs.setAttribute("aria-label",h.kind);
  tabs.innerHTML=h.choices.map((c,i)=>'<button type="button" data-fate-path="'+i+'">'+c.label+'</button>').join("");
  const ledger=h.kind===calvinLabel?'<p>GA3P and GAP both mean glyceraldehyde 3-phosphate. For three CO₂ fixed, three RuBP supply 15 carbons. Six trioses contain 18 carbons in total. Five regenerate RuBP, leaving one net three-carbon unit. This costs nine ATP and six NADPH.</p>':"";
  notes.innerHTML='<summary>Reading the route · course source</summary>'+ledger+'<p>The dot follows a selected connection. It can represent a carbon skeleton, a nitrogen transfer, electrons or coupled reactions. Other substrates and products appear in the reaction card. Routes can operate together. Speed and width do not measure flux.</p><p>Changing topics keeps the same map. Closing restores the previous filters and hormone overlay.</p><small>'+h.source+'</small>';
  chooseBranch(variant,start);
}
function chooseBranch(n,start=0){
  if(selection)closePopup();
  const h=fuel.topic,c=h.choices[n],trace=fuel.variants[n];
  const color=fatePalette[n%fatePalette.length];
  Object.assign(fuel,{key:"branch",choice:c,color,trace,gate:-1,step:start,last:null,progress:0,
    path:trace.map(s=>s.i),active:new Set(trace.map(s=>s.code)),bright:new Set(trace.flatMap(s=>[s.from,s.to]))});
  fuelHost.style.setProperty("--fate",color);
  for(const b of fuelPanel.querySelectorAll("[data-fate-path]"))b.setAttribute("aria-pressed",String(+b.dataset.fatePath===n));
  // Both substrates of the KS condensation belong in the focused view.
  if(fuel.active.has("FASN·KS")){
    for(const id of ["fasKS","fasMal"]){fuel.bright.add(id);fuel.ids.add(id)}
  }
  if(h.node==="fasAcyl" && fuel.active.has("HADHB")){
    fuel.bright.add("acoaB");
    fuel.ids.add("acoaB");
  }
  const calvin=h.kind===calvinLabel,renew=c.label==="RuBP renewal";
  fuelPanel.querySelector(".fate-balance").classList.toggle("renew",renew);
  const kind=calvin?(renew?"Cycle regeneration · 15 C":"Net output · 1 triose per 3 CO₂"):h.kind;
  const overlay=fuel.previous.hormone?'<small>'+hormones[fuel.previous.hormone].name+' overlay paused</small>':"";
  fuelPanel.querySelector(".fuel-outcome").innerHTML='<h3>'+c.headline+'</h3><b>'+kind+'</b>'+overlay;
  const jump=fuelPanel.querySelector(".fate-jumps");
  jump.innerHTML=trace.length===1?"":trace.map((s,i)=>'<button type="button" data-fate-jump="'+i+'" title="'+(i+1)+' · '+s.code+'" aria-label="Step '+(i+1)+' · '+s.code+'"></button>').join("");
  const gate=c.gate||trace[0].code;
  fuel.regulator=h.kind==="Regulatory signal"?controlItems.find(item=>item.src===h.node && item.target===gate):null;
  const dest=fateEntry(trace.at(-1).to);
  const regulated=trace.filter(s=>controlItems.some(item=>item.index===s.i));
  const controlsHtml=regulated.length?'<details class="fate-controls"><summary>Regulation along this route ('+regulated.length+')</summary>'+
    regulated.map(s=>'<button type="button" class="fuel-related" data-fuel-target="'+s.code+'">'+s.code+' ↗</button>'+
      controlItems.filter(item=>item.index===s.i).map(item=>'<p><button type="button" class="fate-rule-toggle" data-fate-reg="'+item.k+'" data-sign="'+item.sign+'" aria-pressed="'+(fuel.regulator===item)+'">'+(item.sign>0?"⊕ ":"⊖ ")+item.label+' <span>on map</span></button> '+item.text+'</p>').join("")).join("")+'</details>':"";
  const onward=dest && dest.node!==h.node?'<button type="button" class="fuel-related" data-fate-open="'+dest.node+'">Continue · '+dest.title+' →</button>':"";
  fuelPanel.querySelector(".fuel-feedback").innerHTML='<div class="fate-signal"></div><p>'+c.why+'</p><button type="button" class="fuel-related" data-fuel-target="'+gate+'">Inspect '+gate+' ↗</button>'+onward+microbialView.compare(h.node)+controlsHtml;
  syncFateRegulator();
  updateFuelStep();
  fuelPanel.scrollTop=0;
  render();
  fitFuel();
  runFuelClock();
}

function syncFateRegulator(){
  const item=fuel.regulator;
  const box=fuelPanel.querySelector(".fate-signal");
  box.innerHTML=item?'<button type="button" data-clear-reg data-sign="'+item.sign+'" aria-label="Hide regulatory link">'+item.label+(item.sign>0?" → ":" ⊣ ")+item.target+' <span>×</span></button>':"";
  for(const button of fuelPanel.querySelectorAll("[data-fate-reg]"))
    button.setAttribute("aria-pressed",String(+button.dataset.fateReg===item?.k));
}
function toggleFateRegulator(k){
  if(selection)closePopup();
  const item=controlItems[k];
  fuel.regulator=item && item!==fuel.regulator?item:null;
  syncFateRegulator();
  if(fuel.regulator){
    fuel.step=fuel.path.indexOf(item.index);
    fuel.progress=.5;
    fuel.paused=true;
    fuelPanel.scrollTop=0;
    updateFuelStep();
    runFuelClock();
  }
  render();
  fitFuel();
}

// Use the exact clipped segment used by the map. Join a side substrate
// to the midpoint without assigning the major product to its branch.
function drawFateTraces(){
  for(const s of fuel.trace){
    const r=reactions[s.i],{path,center,satellites}=edges[s.i];
    const leg=id=>{
      if(id===r.from || id===r.to){
        const pts=id===r.from?path:[...path].reverse();
        const part=[];
        for(let j=0;j<pts.length-1;j++){
          part.push(pts[j]);
          if(segmentDistance(center.x,center.y,pts[j],pts[j+1])<.001)break;
        }
        return part;
      }
      const p=satellites.find(a=>a.id===id)?.attach || clipPathStart([points[id],center],nodeBoxes[id],1.4)[0];
      return p?[p]:[];
    };
    const track=s.from===r.from && s.to===r.to?path:s.to===r.from && s.from===r.to?[...path].reverse():
      [...leg(s.from),center,...leg(s.to).reverse()];
    s.geometry=track.filter((p,i)=>!i || Math.hypot(p.x-track[i-1].x,p.y-track[i-1].y)>.01);
    const weight=clamp(mapFrame().scale*camera.zoom*.105,1.65,2.8);
    if(r.code==="HADHB" && fuel.topic?.node==="fasAcyl"){
      arrow([center,path.at(-1)],0,fuel.color,.98,weight);
    }
    if(r.code==="FASN·KS"){
      // Keep the second substrate visible alongside the animated carbon path.
      const other=s.from===r.input ? path[0] : satellites.find(a=>a.id===r.input)?.attach;
      if(other)line(other,center,fuel.color,weight*.7,[3,3]);
    }
    arrow(s.geometry,0,fuel.color,.98,weight,r.transport?[6,4]:r.multi?[9,3,2,3]:[],!!r.transport);
  }
}

// Endocrine signals and local feedback have separate inputs. A whole-body
// preset is never used to infer an intracellular ATP/ADP ratio.
const signalChains = {
  insulin: {
    time:"Minutes", entry:"Insulin receptor · tyrosine kinase", relay:"IRS → PI3K → Akt",
    liver:["GYS2","Akt inhibits GSK-3. Phosphatases favor active glycogen synthase. In the fed liver, dephosphorylated PFKFB1 also raises fructose 2,6-BP, which activates PFK-1 and inhibits FBPase-1."],
    muscle:["GLUT4","Akt promotes GLUT4 delivery to the cell surface and inhibits GSK-3. More glucose enters and glycogen synthase is more active."]
  },
  glucagon: {
    time:"Minutes",entry:"Glucagon receptor · Gₛ",relay:"Adenylyl cyclase → cAMP → PKA",
    liver:["PFK-1","PKA phosphorylates liver PFKFB1. PFK-2 activity falls and FBPase-2 activity rises. Less fructose 2,6-BP weakens PFK-1 activation and releases FBPase-1 from inhibition."],
    note:"Skeletal muscle does not use this glucagon switch. Epinephrine and contraction mobilize muscle glycogen."
  },
  epinephrine: {
    time:"Seconds to minutes",entry:"β-Adrenergic receptor · Gₛ",relay:"cAMP → PKA → phosphorylase kinase",
    liver:["PYGL","Phosphorylase kinase activates glycogen phosphorylase. The liver can release glucose into blood. Hepatic α₁ receptors can also signal through Ca²⁺."],
    muscle:["PYGM","Phosphorylase kinase activates muscle glycogen phosphorylase. Contraction supplies a second signal via Ca²⁺ and calmodulin. The muscle uses its glycogen locally."]
  },
  cortisol: {
    time:"Hours",entry:"Intracellular glucocorticoid receptor",relay:"Nuclear entry → altered transcription",
    liver:["PCK1","The hormone–receptor complex regulates transcription at glucocorticoid response elements. More PEPCK increases the liver’s capacity for gluconeogenesis."],
    note:"During sustained stress, muscle protein breakdown supplies amino acids to the liver."
  },
  adiponectin: {
    time:"Minutes to hours",entry:"Adiponectin receptors · AdipoR1 / R2",relay:"AMPK activation → ACC inhibition",
    liver:["ACACA","AMPK phosphorylates acetyl-CoA carboxylase. Malonyl-CoA production falls and fatty acid synthesis slows."],
    muscle:["β-Oxidation","Less malonyl-CoA relieves inhibition of CPT1B. This favors mitochondrial fatty acid entry and oxidation."]
  },
  leptin: {
    time:"Long-term energy balance",entry:"Hypothalamic leptin receptor · LepRb",relay:"JAK2 → STAT3 → gene expression",
    note:"Leptin signals stored fat to the hypothalamus. It promotes satiety through neural circuits, so this map shows a brain response rather than a direct switch on a liver enzyme."
  },
  lowInsulin:{
    time:"Insulin deficiency",entry:"Less insulin reaches its receptor",relay:"Reduced IRS → PI3K → Akt signaling",
    liver:["G6PC1","Insulin no longer adequately restrains hepatic glucose production. Glucose release rises."],
    muscle:["GLUT4","Fewer GLUT4 transporters reach the membrane in response to insulin. Glucose uptake falls."]
  },
  insulinResistance:{
    time:"Reduced sensitivity",entry:"Insulin present · weaker tissue response",relay:"Blunted metabolic signaling",
    liver:["G6PC1","At a given insulin concentration, suppression of hepatic glucose production is incomplete."],
    muscle:["GLUT4","Weaker insulin-stimulated GLUT4 recruitment reduces glucose uptake. The defect can occur at several steps."]
  }
};
function signalMechanism(id,tissue) {
  const chain=signalChains[id];
  if(!chain) return "";
  const rows=(tissue?[tissue]:["liver","muscle"]).map(key=>{
    const effect=chain[key];
    if(!effect) return "";
    const codes=[effect[0]];
    if(key==="liver" && id==="insulin")codes.push("PFK-1");
    if(key==="liver" && id==="glucagon")codes.push("FBP1");
    const target=tissue ? codes.map(code=>'<button type="button" data-signal-step="'+code+'">Locate '+code+' →</button>').join(" ") : "";
    return '<p><b>'+(key==="liver"?"Liver":"Muscle")+'</b> '+effect[1]+'</p>'+target;
  }).join("");
  return '<div class="signal-chain"><strong>'+chain.time+'</strong><ol><li>'+chain.entry+'</li><li>'+chain.relay+'</li></ol>'+rows+
    (chain.note && !tissue?'<p>'+chain.note+'</p>':'')+'</div>';
}
// Keep the selected mechanism visible below the sticky heading on short screens.
function revealSignal() {
  if(!hormonePanel.open || !hormoneFeedback.querySelector(".signal-detail"))return;
  const panel=hormonePanel.getBoundingClientRect();
  const feedback=hormoneFeedback.getBoundingClientRect();
  if(feedback.bottom>panel.bottom)hormonePanel.scrollTop+=Math.min(
    feedback.top-panel.top-hormonePanel.querySelector("summary").offsetHeight-12,feedback.bottom-panel.bottom+8);
}
function signalInCell(id) {
  const sequence=hormones[id]?.sequence;
  if(sequence)return '<details class="signal-detail" open><summary>Follow the switch</summary><div class="signal-chain"><ol>'+
    sequence.map(([code,label])=>'<li><button type="button" data-signal-step="'+code+'">'+label+' ↗</button></li>').join("")+
    '</ol></div></details>';
  if(!["liver","muscle"].includes(activeSceneId)) return "";
  const direct=Object.hasOwn(signalChains,id);
  const key=direct ? id : ({fed:"insulin",restFed:"insulin",sprint:"epinephrine",fasting:"glucagon",prolonged:"glucagon",exercise:"epinephrine",deficiency:"lowInsulin",resistance:"insulinResistance"})[id];
  let html="";
  if(key && signalChains[key][activeSceneId]) {
    const title=direct?"Signal pathway":endocrineSignals[key].name+" component";
    html='<details class="signal-detail"'+(direct?" open":"")+'><summary>'+title+'</summary>'+signalMechanism(key,activeSceneId)+'</details>';
  }
  const state=id==="sprint" || id==="endurance"?"low":"high";
  return html+'<button type="button" class="fuel-link" data-open-fuel="'+state+'">Explore local glucose control →</button>';
}
function showSignalCard(key) {
  const card=document.querySelector("#ovOrganCard"),signal=endocrineSignals[key];
  if(!signal || !signalChains[key]) return;
  overviewState.organ="signal";
  document.querySelector("#ovCardKicker").textContent="Signal pathway · Human";
  document.querySelector("#ovCardTitle").textContent=signal.name;
  document.querySelector("#ovCardBody").innerHTML=signalMechanism(key)+
    '<small>Lehninger, 6th ed. · Chapters 12, 15 & 23</small>';
  card.style.borderTop="3px solid "+signal.color;
  card.hidden=false;
  card.scrollTop=0;
  document.querySelector("#ovCardClose").focus({preventScroll:true});
}
hormoneFeedback.addEventListener("click",event=>{
  const button=event.target.closest("[data-signal-step]");
  if(button) guideTarget(button.dataset.signalStep);
});


// The paths use the same reactions, direction, geometry and inspector as
// the atlas. A trace is one possible carbon route, not a flux calculation.
const glucoseRoutes={
  liver:{
    high:["GCK","PGM1","UGP2","GYS2"],
    low:["GCK","GPI","PFK-1","ALDOB","TPI1","GAPDH","PGK1","PGAM1","ENO1","PKLR"],
    redox:["GCK","G6PD","PGLS","PGD"]
  },
  muscle:{
    high:["GLUT4","HK2","PGM1","GYS1"],
    low:["GLUT4","HK2","GPI","PFKM","ALDOA / TPI","GAPDH / ENO","PKM1"]
  }
};
const fuelCases={
  high:{label:"High energy",color:"#147865",title:"Store glucose as glycogen",yield:"6C → one 6C glucosyl unit",
    pfk:"High ATP inhibits PFK-1. In this example, abundant cytosolic citrate reinforces that inhibition."},
  low:{label:"Low energy",color:"#285fa6",title:"Make ATP by glycolysis",yield:"6C → 2 pyruvate (3C) · net 2 ATP + 2 NADH",
    pfk:"As ATP is consumed, rising AMP and ADP relieve ATP inhibition of PFK-1 and favor glycolysis."},
  redox:{label:"NADPH demand",color:"#775099",title:"Replenish NADPH",yield:"6C → ribulose 5-P (5C) + CO₂ · 2 NADPH"}
};
let fuel=null;
const fuelHost=document.querySelector("#mapViewport");
fuelHost.insertAdjacentHTML("beforeend",
  '<button type="button" id="fuelTrigger" aria-expanded="false" aria-controls="fuelPanel" hidden>'+
  '<svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9h3c5 0 3-5 8-5h3m-3-3 3 3-3 3M5 9c5 0 3 5 8 5h3m-3-3 3 3-3 3"/></svg>Explore fates</button>'+
  '<aside id="fuelPanel" aria-labelledby="fuelTitle" hidden></aside>');
const fuelPanel=document.querySelector("#fuelPanel"),fuelTrigger=document.querySelector("#fuelTrigger");
const fuelPulse=document.createElement("div");
fuelPulse.id="fuelPulse";
fuelPulse.hidden=true;
canvas.after(fuelPulse);
const isFuelScene=id=>Object.hasOwn(glucoseRoutes,id);
function openFuel(key="high",paused=reduceMotion,hubId=null,variant=0,start=0) {
  if(!fateLibrary[activeSceneId])return;
  if(fuel || !width || !height) return;
  dismissGuidedTour();
  clearSearch();
  closePopup();
  const previous={camera:{...target},group:activeGroup,pathway:activePathway,layers:{...layers},hormone:activeHormone,panel:hormonePanel.open,scroll:hormonePanel.scrollTop};
  for(const box of mapPanels) box.open=false;
  showFilters(false);
  resetAllFilters();
  const count=fateLibrary[activeSceneId].length+Number(isFuelScene(activeSceneId));
  fuel={previous,paused,frame:0,step:0,progress:0};
  fuelHost.classList.add("fuel-mode");
  fuelTrigger.setAttribute("aria-expanded","true");
  fuelPanel.hidden=false;
  fuelPanel.innerHTML='<header><div><small>'+SCENES[activeSceneId].title+' · '+count+' topics</small><h2 id="fuelTitle">Metabolic fates</h2></div>'+
    '<button type="button" data-fuel-action="close" aria-label="Close metabolic fates">×</button></header>'+
    '<select id="fateTopic" aria-label="Choose a metabolic branch point">'+fateOptions()+'</select>'+
    '<div class="fate-balance" hidden><strong>3 RuBP + 3 CO₂ → 6 triose phosphates</strong><div aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><span>5 renew 3 RuBP</span><span>1 net GA3P (GAP)</span></div>'+
    '<div class="fuel-tabs" role="group"></div>'+
    '<div class="fuel-outcome" aria-live="polite"></div>'+
    '<div class="fuel-track"><div class="fuel-count"></div><button class="fuel-readout" type="button" data-fuel-action="inspect"></button>'+
    '<div class="fate-jumps" role="group" aria-label="Jump to a reaction"></div><div class="fuel-player"><button type="button" data-fuel-action="prev" aria-label="Previous reaction">‹</button>'+
    '<button type="button" data-fuel-action="play"></button><button type="button" data-fuel-action="next" aria-label="Next reaction">›</button>'+
    '<button type="button" data-fuel-action="fit">Fit route</button></div></div>'+
    '<div class="fuel-feedback"></div><details class="fuel-notes"><summary>How to read this view</summary><p>Assume glucose is available. High energy means ATP is plentiful relative to demand. The storage example assumes insulin action and spare glycogen capacity. Low energy means AMP and ADP have risen. The moving dot follows one possible route. Its speed and arrow width do not measure flux. Select the current step to inspect its chemistry.</p>'+
    '<p>Cell energy depends on ATP relative to ADP and AMP. A fasting liver can still obtain ATP by oxidizing fatty acids. Hormone overlays are suspended here and restored on exit.</p>'+
    '<small>Course slides 14 · 63–82 and 23 · 34. Lehninger, 6th ed., Chapters 14, 15 & 23.</small></details>';
  fuel.glucoseNotes=fuelPanel.querySelector(".fuel-notes").innerHTML;
  selectFateTopic(hubId||(isFuelScene(activeSceneId)?"glucose":null),key,variant,start);
  fuelPanel.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
}
function closeFuel(restore=true) {
  if(!fuel)return;
  const prev=fuel.previous;
  cancelAnimationFrame(fuel.frame);
  fuel=null;
  fuelPulse.hidden=true;
  fuelGate.hidden=true;
  fuelPanel.hidden=true;
  fuelPanel.replaceChildren();
  fuelHost.classList.remove("fuel-mode");
  fuelTrigger.setAttribute("aria-expanded","false");
  closePopup();
  if(!restore)return;
  activeGroup=prev.group;
  activePathway=prev.pathway;
  pathSelect.value=prev.pathway||"";
  Object.assign(layers,prev.layers);
  for(const item of legend.children){
    if(item.dataset.group!==undefined)item.setAttribute("aria-pressed",String(item.dataset.group===activeGroup));
    if(item.dataset.layer)item.setAttribute("aria-pressed",String(layers[item.dataset.layer]));
  }
  Object.assign(target,prev.camera);
  setHormone(prev.hormone);
  hormonePanel.open=prev.panel;
  hormonePanel.scrollTop=prev.scroll;
  updateLayerKey();
  fuelTrigger.focus({preventScroll:true});
}
function chooseFuelCase(key) {
  if(!fuel?.routes?.[key] || fuel.topic) return;
  if(selection)closePopup();
  const route=fuel.routes[key];
  fuel.key=key;
  fuel.regulator=null;
  fuel.path=route.map(code=>reactions.findIndex(r=>r.code===code));
  fuel.active=new Set(route);
  fuel.bright=new Set(reactions.filter(r=>fuel.active.has(r.code)).flatMap(r=>[r.from,r.to]));
  if(key==="low" && activeSceneId==="muscle")fuel.bright.add("dhap_m");
  if(key==="redox")fuel.bright.add("nadph");
  fuel.gate=reactions.findIndex(r=>r.code===(key==="redox"?"G6PD":activeSceneId==="liver"?"PFK-1":"PFKM"));
  fuel.step=0;
  fuel.progress=0;
  fuel.last=null;
  const data=fuelCases[key];
  fuel.color=data.color;
  fuelHost.style.setProperty("--fate",data.color);
  for(const btn of fuelPanel.querySelectorAll("[data-fuel-case]"))btn.setAttribute("aria-pressed",String(btn.dataset.fuelCase===key));
  const pausedOverlay=fuel.previous.hormone ? '<small>'+hormones[fuel.previous.hormone].name+' overlay paused</small>' : "";
  fuelPanel.querySelector(".fuel-outcome").innerHTML='<h3>'+data.title+'</h3><b>'+data.yield+'</b>'+pausedOverlay;
  renderFuelFeedback();
  updateFuelStep();
  fuelPanel.scrollTop=0;
  render();
  fitFuel();
  runFuelClock();
}
function renderFuelFeedback() {
  const liver=activeSceneId==="liver",pfk=liver?"PFK-1":"PFKM";
  const high=fuel.key==="high",redox=fuel.key==="redox";
  const row=(code,label,sign,note)=>'<button type="button" class="fuel-rule" data-fuel-target="'+code+'"><b data-sign="'+sign+'">'+label+'<span aria-hidden="true"> ↗</span></b><span>'+note+'</span></button>';
  let text="";
  if(redox) {
    text='<p>As biosynthesis or antioxidant defense uses NADPH, NADP⁺ rises. This is a separate demand from ATP production.</p>'+
      row("G6PD","NADP⁺ ↑ → G6PD","+","More substrate and less NADPH feedback favor the oxidative pentose phosphate pathway.")+
      row("PGD","6-Phosphogluconate → ribulose 5-P","+","This step releases CO₂ and makes the second NADPH. No ATP is made in this oxidative phase.");
  } else {
    const feedback=high?
      row(pfk,"ATP and citrate ⊣ PFK-1","−","ATP donates phosphate. In excess it also binds a regulatory site, lowering affinity for fructose 6-P."):
      row(pfk,"AMP / ADP → PFK-1","+","Adenylate kinase converts two ADP molecules into ATP and AMP, amplifying the signal of ATP use.");
    const target=high?row(liver?"GYS2":"GYS1","Glucose 6-P → glycogen synthase","+","Glucose 6-P activates glycogen synthase. This example assumes insulin action and space in glycogen stores."):
      liver?row("FBP1","AMP ⊣ FBPase-1","−","AMP also slows the opposing gluconeogenic step. This limits wasteful cycling."):
      row("PYGM","AMP → glycogen phosphorylase","+","Working muscle can also tap local glycogen. The ATP yield above starts with free glucose.");
    const link=liver && high ? '<button class="fuel-related" type="button" data-fuel-target="ACACA">Citrate also activates acetyl-CoA carboxylase ↗</button>':"";
    text='<p>'+fuelCases[fuel.key].pfk+'</p>'+feedback+target+link;
  }
  fuelPanel.querySelector(".fuel-feedback").innerHTML=text;
}
function fuelRule(c) {
  if(fuel.topic)return c===fuel.regulator;
  if(fuel.key!=="high")return false;
  return (c.target==="PFK-1" && c.src==="citC") || c.target==="GYS2" || c.target==="GYS1";
}
function fuelReactionNote(r) {
  if(!fuel) {
    if(!guidedTour && isFuelScene(activeSceneId) && ["PFK-1","PFKM","G6PD","GYS2","GYS1"].includes(r.code))
      return '<button type="button" class="fuel-link" data-open-fuel="'+(r.code==="G6PD"?"redox":"high")+'">Compare glucose fates →</button>';
    if(guidedTour)return "";
    const entry=fateIndex().steps.get(r.code);
    if(!entry && isFuelScene(activeSceneId))return '<button type="button" class="fuel-link" data-open-fuel="high">Compare glucose fates →</button>';
    return traceLink(entry);
  }
  if(fuel.topic)return fuel.active.has(r.code)?'<div class="fuel-hint">'+fuel.topic.title+' · '+fuel.choice.headline+'</div>':"";
  const isPfk=r.code==="PFK-1" || r.code==="PFKM";
  let msg="";
  if(isPfk && fuel.key!=="redox"){
    msg=fuelCases[fuel.key].pfk;
    if(activeSceneId==="liver")msg+=" The separate hormonal signal, fructose 2,6-BP, activates PFK-1. Insulin favors its formation and glucagon lowers it.";
  } else if(r.code==="ACACA" && fuel.key==="high"){
    msg="Cytosolic citrate both restrains PFK-1 and activates ACC. ACC makes malonyl-CoA, which inhibits CPT1. AMPK can oppose ACC activation during energy stress.";
  } else if(fuel.active.has(r.code))msg="Whole route · "+fuelCases[fuel.key].yield;
  return msg?'<div class="fuel-hint">'+msg+'</div>':"";
}
function fuelEdge(r,picked) {
  const on=fuel.active.has(r.code),near=fuel.codes.has(r.code);
  return {effect:null,picked,opacity:fuel.topic && on ? .16 : on || picked ? 1 : near ? .58 : .09,
    weight: picked?3.7:on?clamp(mapFrame().scale*camera.zoom*.1,1.45,2.7):1.35,dash:r.multi && !r.transport?[9,3,2,3]:[]};
}


// Use the clipped path of the current arrow, recomputed by the map on
// every pan or zoom. Only the pulse moves between map redraws.
function moveFuelPulse(){
  if(!fuel)return;
  const index=fuel.path[fuel.step],edge=edges[index];
  let path=fuel.topic?fuel.trace[fuel.step].geometry:edge?.path;
  // Follow the DHAP arm through triose phosphate isomerase before
  // tracing the shared payoff reactions (twice per glucose).
  if(!fuel.topic && reactions[index].code==="ALDOB" && edge.satellites.length){
    path=[path[0],edge.center,edge.satellites[0].attach];
  }
  fuelPulse.hidden=Boolean(selection || !path || path.length<2);
  if(fuelPulse.hidden)return;
  const t=(path.length-1)*(.04+.92*fuel.progress);
  const i=Math.floor(t),p=path[i],q=path[i+1];
  const x=p.x+(q.x-p.x)*(t-i),y=p.y+(q.y-p.y)*(t-i);
  fuelPulse.style.transform="translate("+x+"px,"+y+"px)";
}
function updateFuelStep(){
  const r=reactions[fuel.path[fuel.step]];
  const label=id=>(nodes[id].label||nodes[id].name).replaceAll("\n"," ");
  const n=fuel.step+1;
  const payoff=fuel.key==="low" && ["GAPDH","PGK1","PGAM1","ENO1","PKLR","GAPDH / ENO","PKM1"].includes(r.code);
  fuelPanel.querySelector(".fuel-count").textContent="Step "+n+" of "+fuel.path.length+" · "+r.code+(payoff?" · ×2":"");
  const branch=fuel.trace?.[fuel.step];
  const dest=r.code==="ALDOB"?"GAP + DHAP":r.code==="ALDOA / TPI"?"GAP + DHAP → 2 GAP":label(r.to);
  fuelPanel.querySelector(".fuel-readout").textContent=(branch?branchStepText(branch,label):label(r.from)+" → "+dest)+" ↗";
  fuelPanel.querySelector(".fuel-track").style.setProperty("--done",100*n/fuel.path.length+"%");
  for(const id of fuel.ids)nodeLabels[id].classList.toggle("fate-current",branch?branch.to===id:r.to===id || (r.code==="ALDOB" && r.output===id));
  for(const b of fuelPanel.querySelectorAll("[data-fate-jump]"))b.setAttribute("aria-current",+b.dataset.fateJump===fuel.step?"step":"false");
  fuelPanel.querySelector('[data-fuel-action="play"]').textContent=fuel.paused?"Play":"Pause";
  moveFuelPulse();
}
function runFuelClock(){
  if(!fuel)return;
  cancelAnimationFrame(fuel.frame);
  fuel.last=null;
  fuelPanel.querySelector('[data-fuel-action="play"]').textContent=fuel.paused || selection?"Play":"Pause";
  if(fuel.paused || selection || document.hidden)return;
  const tick=now=>{
    if(!fuel || fuel.paused || selection || document.hidden)return;
    if(fuel.last!==null)fuel.progress+=Math.min(80,now-fuel.last)/1700;
    fuel.last=now;
    if(fuel.progress>=1){
      fuel.progress-=1;
      fuel.step=(fuel.step+1)%fuel.path.length;
      updateFuelStep();
    }else moveFuelPulse();
    fuel.frame=requestAnimationFrame(tick);
  };
  fuel.frame=requestAnimationFrame(tick);
}
function fitFuel(){
  if(!fuel || selection || !width || !height)return;
  const f=mapFrame(),visible=new Set(fuel.topic || width<1080?fuel.bright:fuel.ids);
  if(fuel.regulator?.src)visible.add(fuel.regulator.src);
  if(fuel.key==="high") {
    visible.add(activeSceneId==="liver"?"fbp":"fbp_m");
    visible.add(activeSceneId==="liver"?"f6p":"f6p_m");
  }
  const boxes=[...visible].map(id=>nodeBoxes[id]);
  if(fuel.topic)for(const s of fuel.trace)for(const p of s.geometry)boxes.push({left:p.x,right:p.x,top:p.y,bottom:p.y});
  const x0=(Math.min(...boxes.map(b=>b.left))-f.x-camera.panX)/camera.zoom;
  const x1=(Math.max(...boxes.map(b=>b.right))-f.x-camera.panX)/camera.zoom;
  const y0=(Math.min(...boxes.map(b=>b.top))-f.y-camera.panY)/camera.zoom;
  const y1=(Math.max(...boxes.map(b=>b.bottom))-f.y-camera.panY)/camera.zoom;
  const stacked=fuelStacked(),margin=width<600?10:24;
  const right=width-(stacked?margin:fuelPanel.offsetWidth+34);
  const top=controlsBottom()+13,bottom=height-(stacked?fuelPanel.offsetHeight+26:22);
  const z=clamp(Math.min((right-margin)/(x1-x0),(bottom-top)/(y1-y0)),.4,Math.min(zoomLimits().max,44/f.scale));
  target.zoom=z;
  target.panX=(right+margin)/2-f.x-z*(x0+x1)/2;
  target.panY=(top+bottom)/2-f.y-z*(y0+y1)/2;
  draw();
}
function fuelStacked(){return width<860 && !(width>=600 && height<=520)}
fuelHost.addEventListener("click",event=>{
  const entry=event.target.closest("[data-fate-open]");
  if(entry){
    const {fateOpen,variant=0,start=0}=entry.dataset;
    return fuel?selectFateTopic(fateOpen,"high",+variant,+start):openFuel("high",reduceMotion,fateOpen,+variant,+start);
  }
  const button=event.target.closest("[data-open-fuel],#fuelTrigger");
  if(button)openFuel(button.dataset.openFuel || "high");
  const control=event.target.closest("[data-locate-control]");
  if(control)guideTarget(control.dataset.locateControl);
});
fuelPanel.addEventListener("click",event=>{
  if(!fuel)return;
  const button=event.target.closest("button");
  if(!button)return;
  const {fuelCase,fuelAction,fuelTarget}=button.dataset;
  if("fateOpen" in button.dataset)return;
  if("fateReg" in button.dataset || "clearReg" in button.dataset)return toggleFateRegulator(button.dataset.fateReg);
  if("fatePath" in button.dataset)return chooseBranch(+button.dataset.fatePath);
  if(fuelCase)return chooseFuelCase(fuelCase);
  if(fuelTarget)return guideTarget(fuelTarget);
  if(fuelAction==="close")return closeFuel();
  if(fuelAction==="inspect")return focusRegulatedReaction(fuel.path[fuel.step]);
  const resume=Boolean(selection);
  if(selection)closePopup();
  if(fuelAction==="fit")return fitFuel();
  if("fateJump" in button.dataset){
    fuel.paused=true;
    fuel.step=+button.dataset.fateJump;
    fuel.progress=.5;
  }else if(fuelAction==="play")fuel.paused=resume?false:!fuel.paused;
  else if(fuelAction==="prev" || fuelAction==="next"){
    fuel.paused=true;
    fuel.step=(fuel.step+(fuelAction==="next"?1:-1)+fuel.path.length)%fuel.path.length;
    fuel.progress=.5;
  }
  updateFuelStep();
  runFuelClock();
});
fuelPanel.addEventListener("change",event=>{
  if(fuel && event.target.id==="fateTopic")return selectFateTopic(event.target.value);
});
document.addEventListener("visibilitychange",runFuelClock);
new ResizeObserver(()=>{if(fuel && fuelStacked())fitFuel()}).observe(fuelPanel);


// Keep the controlling enzyme readable when the regular enzyme label
// would collide with the substrate. The callout always points at its edge.
const fuelGate=document.createElement("button");
fuelGate.id="fuelGate";
fuelGate.type="button";
fuelGate.hidden=true;
fuelHost.append(fuelGate);
fuelGate.addEventListener("click",()=>{if(fuel)focusRegulatedReaction(fuel.gate)});
function positionFuelGate(){
  if(fuel.topic){fuelGate.hidden=true;return;}
  const center=edges[fuel.gate].center;
  const top=controlsBottom()+4;
  const right=fuelStacked()?width:width-fuelPanel.offsetWidth-26;
  const bottom=height-(fuelStacked()?fuelPanel.offsetHeight+18:0);
  fuelGate.hidden=Boolean(selection || center.x<0 || center.x>right || center.y<top || center.y>bottom);
  if(fuelGate.hidden)return;
  const high=fuel.key==="high",redox=fuel.key==="redox";
  const text=redox?"G6PD ↑":high?"PFK-1 ↓":"PFK-1 ↑";
  if(fuelGate.textContent!==text)fuelGate.textContent=text;
  fuelGate.dataset.state=redox?"use":high?"slow":"fast";
  const w=fuelGate.offsetWidth,h=fuelGate.offsetHeight;
  fuelGate.title=redox?"Glucose 6-phosphate dehydrogenase":"Phosphofructokinase-1 · inspect feedback";
  const neighbors=[...fuel.bright].map(id=>nodeBoxes[id]);
  if(high)neighbors.push(nodeBoxes[reactions[fuel.gate].from],nodeBoxes[reactions[fuel.gate].to]);
  let anchor=null;
  const preferred=high?-1:1;
  for(const space of [18,44,77,115,145]){
    for(const side of [preferred,-preferred]){
      const x=center.x+side*(w/2+space);
      const box=nameBox({x,y:center.y},w,h);
      if(box.left<4 || box.right>right-4 || neighbors.some(b=>boxesTouch(box,b,2)))continue;
      anchor={x,side};break;
    }
    if(anchor)break;
  }
  if(!anchor){fuelGate.hidden=true;return;}
  fuelGate.style.left=anchor.x+"px";
  fuelGate.style.top=center.y+"px";
  ctx.save();
  line({x:anchor.x-anchor.side*w/2,y:center.y},{x:center.x+anchor.side*5,y:center.y},edgeColor(reactions[fuel.gate]),1.2);
  ctx.restore();
}


// Each cell has its own pools, controls, structure references and traces.
const microbeScenes=(()=>{

  const ec="Escherichia coli", sc="Saccharomyces cerevisiae";
  const carbon="Ch. 14 · glycolysis and the pentose phosphate pathway", tca="Ch. 16 · citric acid cycle",
    respiration="Ch. 19-I · slides 36, 72–74, 87", light="Ch. 19-II · slides 28–32, 49",
    nitrogen="Ch. 22 · slides 2–21", ferment="Ch. 14 · slides 35–43";
  const journal=id=>"https://pmc.ncbi.nlm.nih.gov/articles/PMC"+id+"/";
  const evidence={mGS:[nitrogen,3973380],mNodule:[nitrogen,6784058],mLight:[light,11269200],
    mETC:[respiration,21694],mYeast:[ferment,3497381],mNdi:[respiration,7338081]};
  for(const [id,[context,pmc]] of Object.entries(evidence))
    regulationSources[id]={context,label:"Course context and supporting article",url:journal(pmc)};
  Object.assign(molecules,{
    acetald:molecule("Acetaldehyde",{a:[52,90,"H₃C"],b:[110,58],c:[166,90,"H"],o:[110,15,"O"]},[["a","b"],["b","c"],["b","o",2]]),
    ethanol:molecule("Ethanol",{a:[52,90,"H₃C"],b:[110,58,"CH₂"],o:[170,90,"OH"]},[["a","b"],["b","o"]]),
    n2gas:molecule("Dinitrogen",{a:[78,68,"N"],b:[138,68,"N"]},[["a","b",3]],"N₂ contains a nitrogen–nitrogen triple bond."),
    nh3gas:molecule("Ammonia",{a:[105,61,"N"],b:[46,90,"H"],c:[169,90,"H"],d:[105,16,"H"]},[["a","b"],["a","c"],["a","d"]]),
    h2gas:molecule("Dihydrogen",{a:[78,68,"H"],b:[138,68,"H"]},[["a","b"]]),
    h2s:molecule("Hydrogen sulfide",{a:[50,85,"H"],b:[105,47,"S"],c:[160,85,"H"]},[["a","b"],["b","c"]])
  });

  // Protein states have their own chemistry. A covalently bound nucleotide
  // on tyrosine must not reuse the drawing for a free UMP or AMP pool.
  function modifiedTyr(key,label,group){
    const atoms={a:[45,68],b:[66,33],c:[107,33],d:[128,68],e:[107,103],f:[66,103],r:[9,68,"R"],o:[163,68,group?"O":"OH"]};
    const bonds=[["r","a"],["a","b",2],["b","c"],["c","d",2],["d","e"],["e","f",2],["f","a"],["d","o"]];
    if(group){atoms.m=[206,68,group];bonds.push(["o","m"]);}
    molecules["state_"+key]=molecule(label,atoms,bonds,"R denotes the rest of the tyrosine side chain and protein. Only the attachment site is shown.");
  }
  modifiedTyr("pii","PII · Tyr51");
  modifiedTyr("ump","PII · Tyr51–UMP","UMP");
  modifiedTyr("gsHigh","GS · Tyr397");
  modifiedTyr("gsLow","GS · Tyr397–AMP","AMP");
  const mod=(a,b,remove,change)=>({left:[["state_"+a,remove?"o m o-m":"o"]],right:[["state_"+b,remove?"o":"o m o-m"]],change,title:"Covalent modification"});
  const qMarks="top bottom a-top d-bottom",hydride="c4 c4-h4a c4-h4b";
  const qReduction={left:[["q",qMarks]],right:[["qh2",qMarks]],change:"Two electrons and two protons reduce the quinone head group."};
  const qOxidation={left:qReduction.right,right:qReduction.left,change:"Oxidation of the quinol releases protons and supplies electrons to cytochrome c."};
  const diagrams={
    UT:mod("pii","ump",false,"GlnD transfers UMP from UTP to Tyr51 of PII."),
    UR:mod("ump","pii",true,"GlnD hydrolyzes the linkage to release UMP."),
    AR:mod("gsLow","gsHigh",true,"GlnE uses inorganic phosphate to remove AMP from Tyr397, producing ADP."),
    AT:mod("gsHigh","gsLow",false,"GlnE transfers AMP from ATP to the phenolic oxygen of Tyr397."),
    GS:chemistry["gluC:glnC"],
    GOGAT:{left:[["akg","b-o"],["gln","c0 c0-c1"]],right:[["glu","b-n","2 × L-Glutamate"]],change:"The amide nitrogen of glutamine becomes the amino group of a second glutamate."},
    FNR:{left:[["nadOx","c4"]],right:[["nadh",hydride]],change:"Two reduced ferredoxins supply the electrons for reduction of NAD⁺ at C4."},
    "QA / QB":qReduction,
    "bo₃":{left:[["qh2",qMarks,"2 × Ubiquinol"],["o2","a-b"]],right:[["q",qMarks,"2 × Ubiquinone"],["h2o","","2 × Water"]],change:"Two ubiquinols donate four electrons. The oxidase cleaves the O–O bond and reduces one O₂ to two water molecules."},
    CIII:qOxidation,
    CIV:{left:[["o2","a-b"]],right:[["h2o","","2 × Water"]],change:"Four electrons from reduced cytochrome c reduce one O₂ to two water molecules."}
  };
  for(const [entry,via] of [["Ndi1","FAD"],["NDH-1","FMN and iron–sulfur centers"]]){
    diagrams[entry]={left:[["nadh",hydride],...qReduction.left],right:[["nadOx","c4"],...qReduction.right],change:"NADH donates a hydride. Electrons reach ubiquinone via "+via+"."};
  }

  const et={electron:true,crossType:"redox"}, rev={rev:true};
  const bactATP=pdb("6OQR","F₀F₁ ATP synthase",ec,"Representative bacterial complex","ATP");
  const bc=pdb("2QJP","Cytochrome bc₁","Rhodobacter sphaeroides","Inhibitor-bound bacterial reference","bc₁");
  const gog=pdb("1OFD","Glutamate synthase","Synechocystis sp.","Homolog showing the glutamate synthase core","GOGAT");
  const ATPnote="Protons return to the cytoplasmic side through F₀. Rotation couples that flow to ATP synthesis in F₁.";
  const sugars={glc:"Glucose",g6p:"Glucose 6-P",f6p:"Fructose 6-P",fbp:"Fructose 1,6-BP",dhap:"DHAP",gap:"GAP",bpg:"1,3-BPG",pg3:"3-PG",pg2:"2-PG",pep:"PEP",pyr:"Pyruvate",mal:"Malate",glu:"Glutamate",gln:"Glutamine",nh4:"NH₄⁺",nadph:"NADPH",nadh:"NADH",nadOx:"NAD⁺",atp:"ATP",o2:"O₂",h2o:"H₂O",qh2:"QH₂",co2:"CO₂",pgl:"6-P-gluconolactone",ru5p:"Ribulose 5-P",r5p:"Ribose 5-P",iso:"Isocitrate"};
  function make(id,title,organism,panelTitle,bounds,source){
    const [x1,y1,x2,y2]=bounds;
    const scene={id,title,organism,panelTitle,panelContext:title,panelHelp:"Choose a condition to compare relative activities.",
      panelEmptyText:"Select a condition to highlight its effects on the map.",
      mapKeyHtml:'<span>→ Forward</span><span>⇌ Reversible</span><span>⇢ Transport</span><span>⇒ Electron transfer</span><span>⋯ Coupled participant</span></div>'+
        '<p>'+title+' · '+source+'.</p><p>Click a name, arrow or protein. Use Explore fates to trace a route. Structural homologs are identified in the reaction card.</p>',
      ownBoundary:true,groupLabels:{},nodes:{},reactions:[],controls:[],hormones:{},guide:[],anatomy:{},zones:[],pathwayCaptions:[],
      pathwayCatalog:[],boundsExtras:()=>[[x1,y1],[x2,y2]]};
    const topics=fateLibrary[id]=[],models=[],captions=[];
    function put(group,location,rows){
      for(const [key,x,y,mol=key,label,info,anchor=false] of rows){
        const name=molecules[mol]?.name||rdkitStructures[mol]?.name||label||sugars[mol]||key;
        scene.nodes[key]={name,label:label||sugars[mol]||name,position:[x,y,0],location,group,molecule:mol||("state_"+key),info,anchor};
      }
    }
    function path(name,where,group,mode,rows,course=source){
      if(!scene.pathwayCatalog.some(([k])=>k===name))scene.pathwayCatalog.push([name,name,r=>r.pathway===name||r.also===name]);
      for(const [from,to,code,enzyme,eq,opt={}] of rows){
        const r={from,to,code,name:enzyme,eq,pathway:name,where,group,mode,course,...opt};
        if(diagrams[code])r.diagram=diagrams[code];
        if(code==="bc₁" && id==="purpleBacteria")r.diagram=qOxidation;
        if(!r.proteins)r.proteins=[pdbLookup(enzyme,organism+" "+enzyme)];
        scene.reactions.push(r);
      }
    }
    function state(key,name,description,src,up,down=[]){
      const effects={};
      for(const [sign,codes] of [[1,up],[-1,down]])for(const entry of codes){
        const [code,detail]=Array.isArray(entry)?entry:[entry,description];
        effects[code]={...rule(sign,"state",detail,src),readout:"relative activity"};
      }
      scene.hormones[key]={name,description,effects,family:panelTitle};
    }
    const ctl=(src,target,sign,label,text,source,arc,kind="Regulation")=>scene.controls.push({src,target,sign,label,text,source,arc,kind});
    const topic=(node,label,rows,ref=source,kind="Alternative routes")=>topics.push(hub(node,label,ref,rows.map(row=>choice(...row)),kind));
    const part=(key,name,x,y,text,color="#50716e",anchor=[x,y])=>{scene.anatomy[key]={name,position:[x,y,0],anchor,color,text};};
    const caption=(text,x,y,color="#597484")=>captions.push({text,x,y,color});
    function protein(code,label,kind,x,y,size=1,hDir,angle=0){
      models.push([{code,label,kind,x,y,hDir,angle,hPump:hDir?"H⁺":null,fill:"#d7ebf0",stroke:"#48818c"},size]);
    }
    function draw(fn){
      scene.drawOrganelle=()=>{
        const z=mapFrame().scale*camera.zoom;
        const rim=(pal,a,b,c,d,r=3,w=.17)=>roundedMembrane(project([a,b]),project([c,d]),pal,z*r,z*w);
        ctx.save();fn(rim,z);
        ctx.textAlign="center";ctx.textBaseline="middle";
        const size=clamp(z*.4,10,21);
        ctx.font=`italic 600 ${size}px Arial`;
        for(const cap of captions){
          const p=project([cap.x,cap.y]);
          ctx.fillStyle=cap.color;mapCaption(cap.text,p.x,p.y,size);
        }
        ctx.restore();
        for(const [m,s] of models)drawMembraneProteins([m],[...reactionGroups(reactions.find(r=>r.code===m.code))],s);
      };
    }
    return {scene,put,path,state,topic,ctl,protein,part,caption,draw};
  }


  function glycolysis(m,yeast){
    const {put,path,caption}=m,cyt="Cytosol",glk=yeast?"Hxk2":"Glk";
    const codes=["glc","g6p","f6p","fbp","gap","bpg","pg3","pg2","pep","pyr"];
    put("carb",cyt,codes.map((k,i)=>[k,-12.5,7.45-1.28*i,k,undefined,undefined,[0,1,3,9].includes(i)]));
    put("carb",cyt,[["dhap",-9.55,3.25]]);
    caption("Glycolysis",-12.5,8.52,"#397f79");
    const ymodel=(id,name)=>yeast?{proteins:[pdb(id,name,sc)]}:{};
    path("Glycolysis",cyt,"carb","cat",[
      ["glc","g6p",glk,yeast?"Hexokinase":"Glucokinase","Glucose + ATP → glucose 6-P + ADP",
        yeast?ymodel("1IG8","Hexokinase II"):{note:"This route starts with free intracellular glucose. Uptake by the phosphotransferase system can also supply glucose 6-phosphate."}],
      ["g6p","f6p","PGI","Phosphoglucose isomerase","Glucose 6-P ⇌ fructose 6-P",rev],
      ["f6p","fbp","PFK","Phosphofructokinase","Fructose 6-P + ATP → fructose 1,6-BP + ADP",yeast?{}:{proteins:[pdb("1PFK","Phosphofructokinase 1",ec)]}],
      ["fbp","gap","FBA","Fructose-bisphosphate aldolase","Fructose 1,6-BP ⇌ GAP + DHAP",{rev:true,output:"dhap",note:"One six-carbon sugar gives two three-carbon phosphates. TPI converts DHAP into a second GAP."}],
      ["dhap","gap","TPI","Triose phosphate isomerase","DHAP ⇌ GAP",{...rev,...ymodel("1YPI","Triose phosphate isomerase")}],
      ["gap","bpg","GAPDH","Glyceraldehyde-3-phosphate dehydrogenase","GAP + NAD⁺ + Pᵢ ⇌ 1,3-BPG + NADH + H⁺",{rev:true,links:yeast?["nadOx"]:[],output:"nadh",crossType:"redox"}],
      ["bpg","pg3","PGK","Phosphoglycerate kinase","1,3-BPG + ADP ⇌ 3-PG + ATP",{rev:true,...(yeast?{output:"catp"}:{links:["atp"]}),crossType:"energy",...ymodel("3PGK","Phosphoglycerate kinase")}],
      ["pg3","pg2","PGM","Phosphoglycerate mutase","3-PG ⇌ 2-PG",rev],
      ["pg2","pep","ENO","Enolase","2-PG ⇌ PEP + H₂O",{...rev,...ymodel("1ONE","Enolase")}],
      ["pep","pyr","PK","Pyruvate kinase","PEP + ADP → pyruvate + ATP",{links:[yeast?"catp":"atp"],crossType:"energy",note:"Two trioses yield two pyruvates. With ATP-dependent glucose phosphorylation, glycolysis yields two net ATP per glucose."}]
    ],carbon);
    put("carb",cyt,[["pgl",-8.1,6.17],["pg6",yeast?-4.05:-3.5,6.17,"pg6","6-Phosphogluconate"],["ru5p",yeast?-3.35:-3.5,4.8],["r5p",-7.7,4.8]]);
    put("energy",cyt,[["nadph",yeast?-5.06:.25,yeast?3.35:5.48,"nadph","NADPH","Reducing power for biosynthesis and antioxidant defenses.",true]]);
    caption("Oxidative pentose phosphate pathway",-5.45,7.5,"#397f79");
    path("Pentose phosphate pathway",cyt,"carb","amph",[
      ["g6p","pgl","G6PD","Glucose-6-phosphate dehydrogenase","Glucose 6-P + NADP⁺ → 6-P-gluconolactone + NADPH + H⁺",{links:["nadph"],crossType:"redox"}],
      ["pgl","pg6","PGL","6-Phosphogluconolactonase","6-P-gluconolactone + H₂O → 6-phosphogluconate + H⁺"],
      ["pg6","ru5p","6PGD","6-Phosphogluconate dehydrogenase","6-Phosphogluconate + NADP⁺ → ribulose 5-P + CO₂ + NADPH",{output:"nadph",crossType:"redox"}],
      ["ru5p","r5p","RPI","Ribose-5-phosphate isomerase","Ribulose 5-P ⇌ ribose 5-P",rev]
    ],carbon);
    m.topic("g6p","Glucose 6-P · carbon allocation",[
      ["Glycolysis","@glc|"+glk+"|PGI|PFK|FBA|GAPDH|PGK|PGM|ENO|PK","Follow glucose to pyruvate","Each glucose gives two pyruvates. The trace follows one of the two trioses."],
      ["Other triose","PGI|PFK|FBA>dhap|TPI|GAPDH|PGK|PGM|ENO|PK","Recover the second triose","Isomerization lets both halves of fructose 1,6-bisphosphate enter the same payoff phase."],
      ["Ribose","G6PD|PGL|6PGD|RPI","Supply nucleotide precursors","One carbon leaves as CO₂. Five remain in ribose phosphate."],
      ["NADPH","G6PD|PGL|6PGD>nadph","Provide reducing power","The two oxidative steps each generate a molecule of NADPH. This trace follows the second reduction."]
    ],carbon);
  }

  function cycle(m,yeast){
    const {put,path,caption}=m,where=yeast?"Mitochondrial matrix":"Cytosol",mem=yeast?"Inner mitochondrial membrane":"Plasma membrane";
    const x=yeast?7:-2.25,y=yeast?1.7:-1.82;
    const nad=yeast?"NAD⁺":"NADP⁺",product=yeast?"NADH":"NADPH",pool=yeast?"mnadh":"nadh";
    put("core",where,[
      ["acoa",x-5.65,y+2.9],["citrate",x-1.5,y+2.85],["iso",x+2.55,y+2.65],
      ["akg",x+4.43,y+.45,"akg","α-Ketoglutarate",undefined,true],["scoa",x+3.5,y-2.01],
      ["succ",x+.6,y-3.25],["fum",x-2.72,y-2.93],["mal",x-4.65,y-.9],["oaa",x-4.55,y+1.07]
    ]);
    caption("Citric acid cycle",x,y,"#566fa0");
    const sdh=yeast?"9QDL":"1NEK";
    path("Pyruvate oxidation & TCA cycle",where,"core","cat",[
      [yeast?"mpyr":"pyr","acoa","PDH","Pyruvate dehydrogenase complex","Pyruvate + CoA + NAD⁺ → acetyl-CoA + CO₂ + NADH + H⁺",
        {cofactor:"TPP, lipoamide, CoA, FAD, NAD⁺",links:[pool],bend:yeast?.18:.55}],
      ["oaa","citrate","CS","Citrate synthase","Oxaloacetate + acetyl-CoA + H₂O → citrate + CoA + H⁺",{input:"acoa"}],
      ["citrate","iso","ACO","Aconitase","Citrate ⇌ isocitrate",{rev:true,cofactor:"[4Fe–4S]"}],
      ["iso","akg","IDH","Isocitrate dehydrogenase","Isocitrate + "+nad+" → α-ketoglutarate + CO₂ + "+product,
        {links:[yeast?pool:"nadph"],cofactor:nad, note:yeast?"This route shows mitochondrial NAD-dependent IDH.":"E. coli IDH supplies NADPH and a carbon skeleton for glutamate synthesis."}],
      ["akg","scoa","OGDH","2-Oxoglutarate dehydrogenase complex","α-Ketoglutarate + CoA + NAD⁺ → succinyl-CoA + CO₂ + NADH + H⁺",{links:[pool]}],
      ["scoa","succ","SCS","Succinyl-CoA synthetase","Succinyl-CoA + ADP + Pᵢ ⇌ succinate + ATP + CoA",rev],
      ["succ","fum","SDH","Succinate dehydrogenase","Succinate + Q ⇌ fumarate + QH₂",{rev:true,where:mem,also:"Respiratory chain",output:"qh2",crossType:"redox",cofactor:"FAD, Fe–S centers",note:"Electrons enter the quinone pool here. Succinate dehydrogenase does not pump protons.",proteins:[pdb(sdh,"Succinate dehydrogenase",yeast?sc:ec,"Complex II","II")]}],
      ["fum","mal","FUM","Fumarase","Fumarate + H₂O ⇌ L-malate",rev],
      ["mal","oaa","MDH","Malate dehydrogenase","L-Malate + NAD⁺ ⇌ oxaloacetate + NADH + H⁺",{rev:true,links:[pool]}]
    ],tca);
    m.topic("akg","Citric acid cycle · carbon and electrons",[
      ["Cycle","@oaa|CS|ACO|IDH|OGDH|SCS|SDH|FUM|MDH","Regenerate oxaloacetate","The cycle releases carbon dioxide and transfers electrons to carriers. Oxaloacetate accepts another acetyl group."],
      ["Electron transfer","OGDH|SCS|SDH>qh2|"+(yeast?"CIII|CIV":"bo₃"),"Follow the electrons from succinate","FAD and iron–sulfur centers pass electrons to quinone. Follow the reduced quinone to oxygen."],
      ...(yeast?[]:[["Nitrogen","GOGAT|GS","Divert a carbon skeleton to glutamine","Glutamate synthase combines 2-oxoglutarate and glutamine. GS captures an additional ammonium ion."]])
    ],tca+" · "+respiration);
  }


  function central(yeast){
    const m=make(yeast?"yeast":"bacterium",yeast?"Budding yeast":"E. coli",yeast?sc:ec,yeast?"Carbon & O₂":"Nitrogen status",[-16,-10,16,10],carbon+" · "+respiration);
    glycolysis(m,yeast);
    cycle(m,yeast);
    const {put,path,caption,part,protein,state,ctl,topic}=m, cyt="Cytosol";
    const mem=yeast?"Inner mitochondrial membrane":"Plasma membrane",per=yeast?"Intermembrane space":"Periplasm",mat=yeast?"Mitochondrial matrix":cyt;
    const bottom=yeast?-6.28:-7.42;
    m.draw((rim,z)=>{
      rim(yeast?"wall":"chloro",-16,10,16,-10,yeast?6:5);
      rim("cell",-15.35,9.32,15.35,yeast?-9.32:bottom,yeast?5.5:4.4);
      if(yeast){
        rim("outer",-1.65,6.87,14.6,-8.55,3.8,.24);
        matrixRim(project([-1,6.23]),project([13.95,bottom]),z);
      }
    });
    part("cyt",cyt,-8.9,8.54,yeast?"Yeast glycolysis and alcoholic fermentation share the cytosolic NADH pool.":"E. coli oxidizes pyruvate and runs its citric acid cycle in the cytosol.");
    part("per",per,yeast?2.7:-6.1,yeast?-7.56:-8.8,"Protons accumulate on this side of the energy-converting membrane. Their return through ATP synthase drives ATP production.");
    caption(yeast?"Saccharomyces cerevisiae":"Escherichia coli",yeast?7.55:5.72,8.36,"#337265");
    put("energy",mem,[["qh2",yeast?5.35:-.4,bottom,"qh2","QH₂","Ubiquinol carries two electrons and two protons in the membrane.",true]]);
    put("energy",per,[["pmf",yeast?10.65:8.1,yeast?-7.55:-8.84,null,"H⁺ gradient","The H⁺ concentration difference and the membrane potential together provide a proton-motive force.",true]]);
    put("energy",mat,[
      ["o2",yeast?8.25:4.2,yeast?-3.65:-4.18],["h2o",yeast?10.38:7.59,yeast?-3.65:-5.63],
      ["atp",yeast?11.91:9.57,yeast?-2.45:-3.7,"atp",yeast?"ATP (matrix)":"ATP","Made by substrate-level phosphorylation or ATP synthase.",true]
    ]);
    const oxidase=yeast?"CIV":"bo₃";
    path("Respiratory chain",mem,"energy","cat",[
      [yeast?"mnadh":"nadh","qh2",yeast?"Ndi1":"NDH-1",yeast?"Internal NADH dehydrogenase":"NADH dehydrogenase I",
        yeast?"NADH + H⁺ + Q → NAD⁺ + QH₂":"NADH + Q + 5 H⁺(cytosol) → NAD⁺ + QH₂ + 4 H⁺(periplasm)",
        {...et,site:yeast?[2.45,-5.97]:[-5.69,-6.91],cofactor:yeast?"FAD":"FMN and Fe–S centers",paper:yeast?7338081:3198357,
        links:yeast?[]:["pmf"],
        note:yeast?"The matrix-facing Ndi1 of budding yeast transfers electrons to quinone without pumping protons. It replaces the complex I entry familiar from mammalian mitochondria.":"For each NADH oxidized, complex I pumps four H⁺ from the cytosol to the periplasm. The fifth cytosolic H⁺ in the equation accounts for the net reduction of Q to QH₂.",
        proteins:[yeast?pdb("4G9K","Ndi1",sc,"Matrix-facing alternative dehydrogenase","Ndi1"):pdb("7NYR","Respiratory complex I",ec,"NADH to ubiquinone","I")]}],
      ...(yeast?[["qh2","cytc","CIII","Cytochrome bc₁ complex","QH₂ + 2 cyt c (ox.) + 2 H⁺matrix → Q + 2 cyt c (red.) + 4 H⁺IMS",{...et,links:["pmf"],note:"The Q cycle couples oxidation of one net QH₂ to reduction of two mobile cytochrome c molecules.",proteins:[pdb("1EZV","Cytochrome bc₁",sc,"Complex III","III")]}]]:[]),
      [yeast?"cytc":"qh2","h2o",oxidase,yeast?"Cytochrome c oxidase":"Cytochrome bo₃ ubiquinol oxidase",
        yeast?"4 cyt c (red.) + O₂ + 8 H⁺(matrix) → 4 cyt c (ox.) + 2 H₂O + 4 H⁺(IMS)":"2 QH₂ + O₂ + 8 H⁺(cytosol) → 2 Q + 2 H₂O + 8 H⁺(periplasm)",
        {...et,site:yeast?[9.34,-5.96]:[3.98,-7.01],input:"o2",output:"pmf",paper:yeast?7338081:10037687,
        note:yeast?"Reduced cytochrome c delivers electrons from complex III. Oxygen is reduced to water. Proton pumping contributes to the gradient shown separately.":"Per O₂ reduced, bo₃ pumps four H⁺ into the periplasm. Oxidation of two QH₂ releases four more H⁺ there. Four additional cytosolic H⁺ are used to form water.",
        proteins:[yeast?pdb("7Z10","Cytochrome c oxidase",sc,"Isolated complex IV","IV"):pdb("7CUB","Cytochrome bo₃",ec,"Terminal oxidase","bo₃")]}],
      ["pmf","atp","ATP synthase","F₀F₁ ATP synthase","ADP + Pᵢ → ATP + H₂O",{site:yeast?[11.97,-5.77]:[10.75,-6.85],crossType:"energy",note:yeast?"Protons return to the matrix through F₀. Rotation drives ATP formation in F₁.":ATPnote,proteins:[yeast?pdb("6B8H","ATP synthase",sc,"Mosaic model of complex V","V"):bactATP]}]
    ],respiration);
    protein("SDH","II","peri",yeast?3.52:-2.89,bottom);
    protein(oxidase,yeast?"IV":"bo₃","dimer",yeast?9.95:4,bottom,1,"down");
    protein("ATP synthase",yeast?"V":"ATP","atp",yeast?12.12:10.93,bottom,1.18,"up");
    const chain=yeast?"Ndi1|CIII|CIV":"NDH-1|bo₃";
    topic("qh2","Respiration · two electron donors",[
      ["NADH","@"+(yeast?"mnadh":"nadh")+"|"+chain,yeast?"Ndi1 passes electrons to Q":"Complex I passes electrons to Q",yeast?"Ndi1 transfers matrix electrons without pumping H⁺. Complexes III and IV build the gradient.":"Complex I and bo₃ contribute to the gradient across the plasma membrane."],
      ["Succinate","@succ|SDH>qh2|"+(yeast?"CIII|CIV":"bo₃"),"A second entry to the same pool","Succinate dehydrogenase reduces Q while converting succinate to fumarate. It contributes no direct proton pumping."],
      ["ATP",(yeast?"CIII|CIV":"bo₃")+">pmf|ATP synthase","From electrons to a proton gradient","The trace changes from electron flow to energy coupling. Protons return through ATP synthase. Oxygen ends up in water."]
    ],respiration);
    m.scene.guide=[["Carbon allocation","Glucose 6-P can supply NADPH and ribose through the pentose phosphate pathway.","G6PD"],["Two electron donors","Succinate oxidation links the cycle to the respiratory chain.","SDH"],["Chemiosmosis","A proton gradient supplies energy for ATP formation.","ATP synthase"]];
    if(yeast)fermentation(m);
    else assimilation(m);
    // Open with the branch that distinguishes this cell from the liver.
    const list=fateLibrary[m.scene.id];
    list.unshift(...list.splice(list.findIndex(h=>h.node===(yeast?"pyr":"glu")),1));
    return m.scene;
  }

  function assimilation(m){
    const {put,path,caption,part,protein,topic,ctl,state}=m,cyt="Cytosol";
    m.scene.groupLabels={amino:"Nitrogen & GS",energy:"Respiration & ATP"};
    part("mem","Plasma membrane",-10.3,-5.78,"The bacterial respiratory chain and F₀F₁ ATP synthase are embedded here. The outer membrane lies beyond the periplasm.","#397b73",[-10.3,-7.4]);
    protein("NDH-1","I","L",-6.92,-7.42,1.22,"down");
    put("energy",cyt,[["nadh",-8.63,-4.58]]);
    put("amino",cyt,[
      ["glu",3.61,1.94,"glu","Glutamate",undefined,true],["gln",8.17,1.94,"gln","Glutamine",undefined,true],["nh4",5.99,3.8],
      ["pii",3.27,6.65,null,"PII","GlnB integrates signals of carbon, nitrogen and energy status."],
      ["ump",8.23,6.65,null,"PII–UMP","Uridylylated PII favors removal of AMP from GS."],
      ["gsLow",3.27,4.87,null,"GS–AMP","Adenylylation at Tyr397 decreases the activity of each modified subunit."],
      ["gsHigh",8.23,4.87,null,"Active GS","GS has twelve catalytic subunits arranged in two rings. Individual subunits can gain or lose AMP."]
    ]);
    protein("GS","GS","dimer",4.46,3.38,.8);
    protein("GOGAT","GOGAT","dimer",1.81,.53,.96);
    caption("GS / GOGAT",7.12,-.76,"#9d7425");

    const gs=[pdb("8V22","Glutamine synthetase",ec,"Adenylylated dodecamer","GS")];
    path("Ammonium assimilation",cyt,"amino","ana",[
      ["glu","gln","GS","Glutamine synthetase","Glutamate + NH₄⁺ + ATP → glutamine + ADP + Pᵢ + H⁺",{input:"nh4",links:["atp"],proteins:gs,paper:3973380,note:"ATP activates the side-chain carboxyl of glutamate. Ammonia replaces phosphate to form the amide of glutamine."}],
      ["akg","glu","GOGAT","Glutamate synthase","Glutamine + α-ketoglutarate + NADPH + H⁺ → 2 glutamate + NADP⁺",{input:"gln",links:["nadph"],bend:-.92,proteins:[gog],paper:3973380,note:"The amide nitrogen of glutamine goes to α-ketoglutarate. The other glutamate comes from glutamine itself."}]
    ],nitrogen);
    path("PII & GS modification",cyt,"amino","amph",[
      ["pii","ump","UT","GlnD uridylyltransferase","PII + UTP → PII–UMP + PPᵢ",{bend:.32,paper:3973380}],
      ["ump","pii","UR","GlnD uridylyl-removing activity","PII–UMP + H₂O → PII + UMP",{bend:.32,paper:3973380}],
      ["gsLow","gsHigh","AR","GlnE adenylyl-removing activity","GS–AMP + Pᵢ → GS + ADP",{bend:.32,paper:3973380}],
      ["gsHigh","gsLow","AT","GlnE adenylyltransferase","GS + ATP → GS–AMP + PPᵢ",{bend:.32,paper:3973380,note:"GlnE adds AMP to Tyr397 of GS. The fraction of modified subunits determines the degree of inhibition."}]
    ],nitrogen);
    ctl("gln","UR",1,"Glutamine","High glutamine favors removal of UMP by GlnD.","mGS",-.34);
    ctl("pii","AT",1,"PII","Unmodified PII favors adenylylation of GS.","mGS",-.23);
    ctl("ump","AR",1,"PII–UMP","Modified PII favors removal of AMP from GS.","mGS",.22);
    ctl("gsLow","GS",-1,"Adenylylation","GS–AMP has lower specific activity.","mGS",.24);
    ctl(null,"GS",-1,"Cumulative feedback","Gly, Ala, AMP, CTP, Trp, His, carbamoyl phosphate and glucosamine 6-P inhibit cumulatively. Free AMP also acts independently of covalent AMP on GS.","mGS",null,"Feedback");
    state("limited","Nitrogen limited","Low glutamine and abundant α-ketoglutarate favor PII–UMP and AMP removal. Active GS captures scarce ammonium.","mGS",["UT","AR","GS","GOGAT"],["UR","AT"]);
    state("abundant","Nitrogen abundant","Glutamine promotes UMP removal. Unmodified PII favors AMP addition at Tyr397, reducing GS activity.","mGS",["UR","AT"],["UT","AR","GS"]);
    m.scene.hormones.limited.sequence=[["UT","GlnD adds UMP to PII"],["AR","GlnE removes AMP from GS"],["GS","Active GS captures NH₄⁺"]];
    m.scene.hormones.abundant.sequence=[["UR","GlnD removes UMP from PII"],["AT","GlnE adds AMP to GS"],["GS","GS activity falls"]];
    topic("glu","Glutamate · ammonia assimilation",[
      ["Capture NH₄⁺","@nh4|GS","Capture nitrogen as glutamine","GS spends ATP to add an amide nitrogen to glutamate."],
      ["Transfer nitrogen","GS|GOGAT","Make two glutamates","One glutamate returns to GS. The second is available as a nitrogen donor for other biosynthetic reactions."]
    ],nitrogen);
    topic("pii","PII · regulation of glutamine synthetase",[
      ["Low nitrogen","UT","PII gains UMP","Low glutamine favors this GlnD activity. PII–UMP directs GlnE toward removal of AMP from GS."],
      ["High nitrogen","@ump|UR","PII loses UMP","Glutamine favors removal of UMP. Unmodified PII stimulates the AMP-adding activity of GlnE."],
      ["Activate GS","@gsLow|AR","GlnE removes AMP","Phosphorolysis liberates ADP and restores an active GS subunit."],
      ["Inhibit GS","@gsHigh|AT","GlnE adds AMP","AMP attachment decreases activity at one subunit. The twelve subunits can respond progressively."]
    ],nitrogen,"Covalent regulation");
    topic("pyr","Pyruvate · carbon and respiration",[
      ["Acetyl-CoA","PDH|CS|ACO|IDH","Supply carbon for the cycle","Pyruvate loses one CO₂. Its remaining acetyl group enters citrate."],
      ["NADH","@gap|GAPDH>nadh|NDH-1|bo₃>pmf|ATP synthase","Couple glycolysis to the membrane","Cytosolic NADH can supply complex I directly in this bacterial example."]
    ],respiration);
    m.scene.guide.push(["Carbon meets nitrogen","GOGAT uses the TCA intermediate α-ketoglutarate to make glutamate.","GOGAT"],["Feedback","Compare the nitrogen states to follow PII and the AMP switch.","GS"]);
  }


  function fermentation(m){
    const {part,put,path,protein,topic,ctl,state,caption}=m,cyt="Cytosol",mat="Mitochondrial matrix";
    m.scene.groupLabels={energy:"Respiration & redox",carb:"Sugars & fermentation"};
    part("mat","Matrix",7.3,5.71,"The TCA cycle supplies NADH to the matrix side of Ndi1.","#9d5f52");
    part("mit","Mitochondrion",7.45,7.42,"The inner membrane separates the matrix and the intermembrane space. The latter receives protons from complexes III and IV.","#9d5f52",[7.45,6.87]);
    part("wall","Cell wall",-5.1,-8.48,"The yeast cell wall surrounds the plasma membrane.","#647855",[-5.1,-9.98]);
    protein("Ndi1","Ndi1","peri",1.44,-6.61,1.2);
    protein("CIII","III","dimer",7.42,-6.28,1.08,"down");
    put("energy",cyt,[["nadh",-5.96,1.65],["nadOx",-8.92,-2,"nadOx","NAD⁺","Regenerated when alcohol dehydrogenase reduces acetaldehyde."],["catp",-9.94,.18,"atp","ATP (cytosol)"]]);
    put("energy",mat,[["mnadh",1.1,-3.13,"nadh","NADH (matrix)",undefined,true]]);
    put("energy","Intermembrane space",[["cytc",7.43,-7.66,null,"Cytochrome c","Reduced cytochrome c carries one electron to complex IV."]]);
    put("carb",mat,[["mpyr",.48,1.94,"pyr","Pyruvate"]]);
    put("carb",cyt,[["acetald",-8.04,-5.81],["co2",-11.53,-6.8],["ethanol",-4.07,-5.81,"ethanol","Ethanol",undefined,true]]);
    protein("PDC","PDC","dimer",-10,-3.74,.83);
    protein("ADH","ADH","dimer",-5.03,-4.6,.88);
    caption("Alcoholic fermentation",-7.55,-7.44,"#397f79");
    path("Alcoholic fermentation",cyt,"carb","cat",[
      ["pyr","acetald","PDC","Pyruvate decarboxylase","Pyruvate + H⁺ → acetaldehyde + CO₂",{output:"co2",cofactor:"TPP and Mg²⁺",proteins:[pdb("1PVD","Pyruvate decarboxylase",sc,"","PDC")],diagram:{left:[["pyr","a b a-b"]],right:[["acetald","b c"],["co2",""]],change:"C1 of pyruvate leaves as CO₂. The remaining two carbons form acetaldehyde."},note:"The gas released here makes bread rise. Each glucose yields two molecules of CO₂ during alcoholic fermentation."}],
      ["acetald","ethanol","ADH","Alcohol dehydrogenase","Acetaldehyde + NADH + H⁺ ⇌ ethanol + NAD⁺",{...rev,output:"nadOx",input:"nadh",crossType:"redox",cofactor:"Zn²⁺ and NADH",proteins:[pdb("4W6Z","Alcohol dehydrogenase 1",sc,"","ADH")],diagram:{left:[["acetald","b o b-o"]],right:[["ethanol","b o b-o"]],change:"Hydride from NADH reduces the aldehyde to a primary alcohol."},note:"NAD⁺ returns to GAPDH. The two ATP per glucose come from glycolysis."}]
    ],ferment);
    path("Pyruvate oxidation & TCA cycle","Mitochondrial envelope","carb","cat",[
      ["pyr","mpyr","MPC","Mitochondrial pyruvate carrier","Pyruvate (cytosol) → pyruvate (matrix)",{transport:true,bend:-.42,note:"The mitochondrial pyruvate carrier mediates the inner-membrane step. PDH converts imported pyruvate to acetyl-CoA."}]
    ],tca);
    topic("pyr","Pyruvate · ethanol or respiration",[
      ["Ethanol","PDC|ADH","Two carbons in ethanol","Pyruvate loses one carbon as CO₂. Reduction of acetaldehyde restores NAD⁺. Skeletal muscle can instead keep all three carbons in lactate."],
      ["CO₂","PDC>co2","One carbon in the gas","PDC releases CO₂ before alcohol dehydrogenase acts. A glucose molecule yields two pyruvates."],
      ["Mitochondrion","MPC|PDH|CS|ACO|IDH","Send acetyl groups into the cycle","Under aerobic, glucose-limited conditions, yeast favors respiration. At high glucose, fermentation can coexist with respiration."]
    ],ferment+" · "+tca);
    topic("nadh","NADH · two compartments",[
      ["Cytosol","@gap|GAPDH>nadh|ADH>nadOx","Replenish cytosolic NAD⁺","GAPDH reduces NAD⁺ and ADH regenerates it. Glycolysis can continue without a mitochondrial electron acceptor."],
      ["Matrix","@mnadh|Ndi1|CIII|CIV>pmf|ATP synthase","Oxidize matrix NADH","Ndi1, complex III and complex IV carry electrons to oxygen. Only the last two pump or translocate protons in this route."]
    ],ferment+" · "+respiration);
    ctl("nadOx","GAPDH",1,"NAD⁺ supply","Fermentation replenishes the oxidized cofactor required for continued glycolysis.","mYeast",-.19,"Cofactor supply");
    ctl("o2","CIV",1,"O₂","Oxygen accepts electrons at complex IV.","mNdi",null,"Substrate availability");
    state("rich","High glucose","Budding yeast can form ethanol even in air when glucose is abundant. This is the Crabtree effect.","mYeast",["PDC","ADH","PK"]);
    state("air","Low glucose + O₂","With limited glucose and oxygen available, mitochondrial oxidation accounts for a larger fraction of pyruvate use.","mYeast",["MPC","PDH","Ndi1","CIII","CIV","ATP synthase"],["PDC","ADH"]);
    state("anaerobic","No O₂","Without oxygen as terminal acceptor, ADH regenerates NAD⁺ and glycolysis supplies ATP.","mYeast",["PDC","ADH"],["CIV","CIII","Ndi1"]);
    m.scene.guide.push(["Two carbons or three?","Compare acetaldehyde plus CO₂ with muscle lactate.","PDC"],["NAD⁺ recycling","NADH from glycolysis can reduce acetaldehyde to ethanol.","ADH"],["Yeast electron entry","Ndi1 transfers electrons from matrix NADH to ubiquinone.","Ndi1"]);
  }


  function photo(green){
    const org=green?"Chlorobaculum tepidum":"Rhodobacter sphaeroides",name=green?"Green sulfur bacteria":"Purple bacteria";
    const m=make(green?"greenSulfur":"purpleBacteria",name,org,"Light / Dark",[-12,-6.2,12,6.2],light);
    const {put,path,caption,part,draw,protein,topic,ctl,state}=m;
    const mem="Photosynthetic membrane",per="Periplasmic side",cyt="Cytoplasm",p=green?"P840":"P870",rc=green?"RC I":"RC II";
    const model=green?pdb("6M32","FMO and type I reaction center",org,"P840 complex",p):pdb("1PCR","Type II reaction center",org,"P870 complex",p);
    const carrier=green?"Cytochrome cᶻ":"Cytochrome c₂",q=green?"MQ":"Q",flow="Cyclic electron flow",entry="Light capture & charge separation";
    const relay=green?"Fe–S centers":"Bacteriopheophytin";
    const chain=rc+"|Charge separation|"+(green?"Fd|Cyclic return":"QA / QB");
    m.scene.groupLabels={energy:"Proton gradient & ATP",core:"Electron flow",carb:"Light capture",amino:"Sulfur oxidation"};
    draw((rim,z)=>{
      rim(green?"wall":"reticulum",-12,6.2,12,-6.2,4.1);
      rim(green?"stroma":"cell",-11.45,5.63,11.45,-2.26,3.25,.24);
    });
    caption(org,0,4.94,green?"#397756":"#805c90");
    caption(green?"Type I reaction center":"Type II reaction center",-6.4,4.03,"#397f79");
    caption("Photophosphorylation",7.9,3.99,"#776096");
    part("cyt",cyt,1.36,3.94,"Proton return drives ATP formation on this side of the membrane.");
    part("peri",per,-6.2,-4.97,"This enlarged compartment shows proton accumulation and electron return through cytochrome c.");
    part("mem",mem,2.08,-5.28,green?"Light reaches the reaction center through the chlorosome antenna and FMO protein.":"A section of photosynthetic membrane is shown along the cell perimeter. In purple bacteria this membrane can form extensive internal folds.","#516689",[2.08,-2.26]);
    put("carb",mem,[
      ["photons",-9,2.65,null,"Light","Photon energy is relayed by antenna pigments."],
      ["ant",-5.56,2.95,null,green?"Chlorosome → FMO":"LH2 → LH1",green?"The FMO protein relays excitation from the chlorosome.":"Antenna bacteriochlorophylls pass excitation to the special pair."],
      ["rc",-8.61,-1,null,p,"The bacteriochlorophyll special pair in its ground state.",true],
      ["star",-5.7,.95,null,p+"*","Absorption of excitation energy allows electron transfer.",true]
    ]);
    put("core",mem,[
      ["donor",-5.55,-.98,null,p+"⁺","After charge separation the special pair needs a replacement electron."],
      ["relay",-2.05,.95,null,relay,green?"Iron–sulfur centers relay electrons toward ferredoxin.":"A reduced bacteriopheophytin transfers an electron to bound quinone."],
      ["qPhoto",green?-.57:1.03,-2.26,green?null:"qh2",q+"H₂",green?"Menaquinol in the membrane pool.":"Ubiquinol in the membrane pool.",true]
    ]);
    put("core",per,[["cy",-3.02,-4.03,null,carrier,"The reduced heme returns an electron to "+p+"⁺."]]);
    put("energy",per,[["pmf",6.6,-4.08,null,"H⁺ gradient","Energy stored across the membrane.",true]]);
    put("energy",cyt,[["atp",9.29,1.21,"atp","ATP",undefined,true],["adp",6.74,1.21,null,"ADP + Pᵢ"]]);
    const rcRef={proteins:[model],paper:green?4372062:11269200};
    path(entry,mem,"carb","amph",[
      ["photons","ant","Antenna",green?"Chlorosome and FMO":"Light-harvesting complexes","Photon → excited antenna pigments",{...rcRef,note:"Excitation energy travels between pigments. Charge separation begins at the reaction center."}],
      ["rc","star",rc,"Photosynthetic reaction center",p+" + light → "+p+"*",{input:"ant",...rcRef,note:"Excitation of the special pair raises the energy of one electron. This single reaction-center system does not oxidize water."}],
      ["star","relay","Charge separation","Primary electron transfer",p+"* + acceptor → "+p+"⁺ + reduced acceptor",{...rcRef,...et,output:"donor",multi:true,note:green?"Electron transfer through intermediate acceptors reaches iron–sulfur centers.":"The excited pair passes an electron through a bacteriochlorophyll to bacteriopheophytin."}]
    ]);
    if(green){
      put("core",cyt,[["fd",1.85,.95,null,"Ferredoxin (red.)","Reduced ferredoxin can supply low-potential electrons to metabolism.",true],["red",5.05,2.71,"nadh","NADH"]]);
      put("amino",mem,[["sulfide",4.93,-.54,"h2s","H₂S"],["sulfur",3.68,-1.66,null,"Sulfur","Elemental sulfur is the initial oxidation product in this summary."]]);
      path("Sulfide & reducing power",mem,"amino","amph",[
        ["sulfide","qPhoto","SQR","Sulfide:quinone oxidoreductase","H₂S + MQ → S + MQH₂",{...et,output:"sulfur",bend:-.12,note:"A simplified first oxidation. Electrons from sulfide replenish the quinone pool, allowing electrons to leave the light reaction for biosynthesis."}],
        ["relay","fd","Fd","Ferredoxin reduction","Fe–S (red.) + Fd (ox.) → Fe–S (ox.) + Fd (red.)",{...et,...rcRef}],
        ["fd","red","FNR","Ferredoxin-dependent NAD⁺ reduction","2 Fd (red.) + NAD⁺ + H⁺ → 2 Fd (ox.) + NADH",{...et,where:cyt,note:"This branch retains reducing power for carbon assimilation. A simplified net example is CO₂ + 2 H₂S + light → (CH₂O) + H₂O + 2 S."}]
      ]);
    }
    path(flow,mem,"core","amph",[
      green?["fd","qPhoto","Cyclic return","Return of reducing equivalents to menaquinone","2 Fd (red.) + MQ + 2 H⁺ → 2 Fd (ox.) + MQH₂",{...et,multi:true,note:"The return to the quinone pool is represented as a net route. Intermediate carriers are omitted.",proteins:[]}]:
        ["relay","qPhoto","QA / QB","Quinone reduction at the reaction center","Q + 2 e⁻ + 2 H⁺ → QH₂",{...et,...rcRef,note:"Two excitations supply two electrons through Qᴀ. Qʙ takes up two protons and leaves as quinol."}],
      ["qPhoto","cy","bc₁","Quinol:cytochrome c oxidoreductase",q+"H₂ + 2 cyt c (ox.) + 2 H⁺in → "+q+" + 2 cyt c (red.) + 4 H⁺out",{...et,output:"pmf",bend:.24,proteins:[bc],note:"The Q cycle transfers electrons to cytochrome c while contributing to the proton gradient. The structure shown is the purple bacterial bc₁ complex."}],
      ["cy","rc","Cyt c",carrier+" oxidation","Reduced cyt c + "+p+"⁺ → oxidized cyt c + "+p,{...et,input:"donor",note:"The electron returns to the oxidized special pair. The ground state can absorb another excitation."}]
    ]);
    path("Photophosphorylation",mem,"energy","ana",[
      ["pmf","atp","ATP synthase","F₀F₁ ATP synthase","ADP + Pᵢ → ATP + H₂O",{site:[7.93,-1.93],input:"adp",crossType:"energy",proteins:[bactATP],note:ATPnote+" The representative structure is from E. coli."}]
    ]);
    protein(rc,p,"psii",-7.67,-2.26,1.08);
    protein("bc₁","bc₁","dimer",green?-1.87:-.48,-2.32,1.1,"down");
    protein("ATP synthase","ATP","atp",8.01,-2.26,1.13,"up");
    topic("rc",p+" · light and electrons",[
      ["Light","@photons|Antenna|"+rc+"|Charge separation","Excite the special pair","The antenna directs excitation energy to "+p+". Charge separation leaves "+p+"⁺ and a reduced acceptor."],
      ["Cyclic flow",chain+"|bc₁|Cyt c>rc","Return the electron to "+p,"Electron transfer through the quinone pool helps build the proton gradient. Cyclic flow produces no net reducing equivalents."],
      ["ATP",chain+"|bc₁>pmf|ATP synthase","Store light energy in ATP","Follow the shift from charge separation to the proton gradient and ATP synthesis. Water is not split."],
      ...(green?[["NADH",rc+"|Charge separation|Fd|FNR","Retain reducing power","Reduced ferredoxin supplies electrons for NADH. Replacement electrons must reach P840⁺."]]:[])
    ]);
    if(green)topic("sulfide","Sulfide · a source of electrons",[
      ["Sulfur","SQR>sulfur","Oxidize sulfide","Elemental sulfur accounts for the sulfur in the simplified net reaction."],
      ["Replace electrons","SQR|bc₁|Cyt c>rc","Replenish P840","Electrons can flow from sulfide via menaquinone and cytochrome c to the oxidized reaction center."]
    ]);
    ctl("photons",rc,1,"Light","The antenna supplies excitation energy to the reaction center.","mLight",.18,"Energy supply");
    state("day","Light","Illumination drives charge separation, cyclic electron transfer and photophosphorylation.","mLight",["Antenna",rc,"Charge separation",green?"Fd":"QA / QB","bc₁","Cyt c","ATP synthase"]);
    state("night","Dark","Excitation and light-driven charge separation stop. Only the photochemical steps are marked here.","mLight",[],["Antenna",rc,"Charge separation"]);
    m.scene.guide=[["Capture light","Excitation reaches the bacteriochlorophyll special pair.",rc],["Electron return","Cytochrome c reduces the oxidized reaction center.","Cyt c"],["ATP without O₂","Cyclic electron transfer builds a gradient without water oxidation.","ATP synthase"]];
    if(green)m.scene.guide.push(["Reducing power","Sulfide can replace electrons diverted toward NADH formation.","SQR"]);
    return m.scene;
  }


  function nodule(){
    const m=make("rootNodule","Legume root nodule","Legume and rhizobium","Oxygen supply",[-14,-8,14,8],nitrogen);
    const {put,path,caption,part,draw,protein,topic,ctl,state}=m;
    const host="Plant cytosol",bac="Bacteroid",sym="Symbiosome",side="Bacteroid membrane";
    m.scene.groupLabels={amino:"Fixed nitrogen",energy:"Respiration",carb:"Host carbon",core:"Oxygen supply"};
    draw((rim,z)=>{
      rim("wall",-14,8,14,-8,3);
      rim("cell",-13.58,7.53,13.58,-7.53,2.6);
      rim("chloro",8,-1.81,13.05,-6.86,1.68,.11);
      rim("stroma",8.23,-2.05,12.82,-6.62,1.51,.1);
      rim("vesicle",-7.7,5.64,7.7,-5.81,4.7,.18);
      rim("chloro",-6.95,4.92,6.95,-5.09,4.14,.17);
      rim("cell",-6.55,4.49,6.55,-3.57,3.86,.16);
    });
    part("sym","Symbiosome",0,6.51,"A host-derived membrane surrounds the differentiated bacterium. Carbon enters and fixed nitrogen leaves.","#9e713f",[0,5.64]);
    part("bac","Bacteroid",0,3.92,"A rhizobial cell differentiated for symbiotic nitrogen fixation. The proton gradient forms across its own inner membrane.");
    part("host","Plant cytosol",-10.65,6.51,"The plant supplies organic acids to its symbiont and incorporates exported ammonia into amino acids.");
    part("plastid","Plastid",11.81,-4.25,"Host NADH-dependent GOGAT transfers amide nitrogen to 2-oxoglutarate (2-OG).");
    caption("Host GS / GOGAT",10.53,4.77,"#926820");
    caption("Oxygen buffering",-10.57,-.55,"#566fa0");
    protein("NifHDK","NifHDK","psii",3.5,2.41,1.07);
    protein("Lb","Lb","peri",-9.57,-3.14,.92);
    caption("Legume root nodule",0,-6.65,"#477965");
    put("carb",host,[["sucrose",-10.9,5.32,"suc","Sucrose"],["pep",-10.9,4.02],["oaa",-10.9,2.67],["mal",-10.9,1.3,"mal","Malate (plant)",undefined,true]]);
    put("carb",bac,[["malB",-4.55,1.3,"mal","Malate",undefined,true]]);
    put("core",host,[["o2",-11,-1.78],["lb",-11,-4.44,null,"Oxy-leghemoglobin","Leghemoglobin stores reversibly bound O₂ in the host cytoplasm."]]);
    put("energy",bac,[["bO",-4.4,-1.13,"o2","O₂ (free)"],["red",-1.17,1.3,null,"Reducing power","Carbon oxidation supports both respiration and the supply of electrons to nitrogenase."],["fd",-.67,2.66,null,"Reduced Fd","Ferredoxin or flavodoxin can supply the Fe protein."],["atp",2.16,-1.66,"atp","ATP",undefined,true]]);
    put("energy","Bacteroid periplasm",[["pmf",0,-4.26,null,"H⁺ gradient"]]);
    put("amino",bac,[["n2",1.81,.73,"n2gas","N₂",undefined,true],["nh3",5.18,.73,"nh3gas","NH₃",undefined,true],["h2",4.83,-.94,"h2gas","H₂"]]);
    put("amino",host,[["nh4",10.54,.73,"nh4","NH₄⁺",undefined,true],["gln",10.54,-.78]]);
    put("amino","Host plastid",[["glnP",10.54,-2.81,"gln","Glutamine"],["glu",10.54,-5.86,"glu","Glutamate",undefined,true],["akg",9.1,-4.27,"akg","2-OG"]]);
    const hostProtein=name=>[pdbLookup(name,"plant "+name)];
    const supply="Carbon supply",oxid="Oxygen & respiration",fix="Symbiotic nitrogen fixation";
    path(supply,host,"carb","cat",[
      ["sucrose","pep","Glycolysis","Sucrose breakdown and glycolysis","Sucrose → hexose phosphates → PEP",{multi:true,proteins:hostProtein("Sucrose synthase")}],
      ["pep","oaa","PEPC","PEP carboxylase","PEP + HCO₃⁻ → oxaloacetate + Pᵢ",{proteins:hostProtein("PEP carboxylase")}],
      ["oaa","mal","MDH","Malate dehydrogenase","Oxaloacetate + NADH + H⁺ ⇌ malate + NAD⁺",{rev:true,proteins:hostProtein("Malate dehydrogenase")}],
      ["mal","malB","DctA","Dicarboxylate uptake","Host malate → bacteroid malate",{transport:true,multi:true,where:sym,proteins:[pdbLookup("DctA","rhizobium dicarboxylate transporter DctA")],note:"Malate crosses the host symbiosome membrane and the bacterial envelope. DctA mediates uptake at the bacterial inner membrane."}],
      ["malB","red","TCA","Dicarboxylate oxidation","Malate oxidation → CO₂ + reducing equivalents",{multi:true,where:bac,proteins:[pdbLookup("Malate dehydrogenase","rhizobial malate dehydrogenase")]}]
    ]);
    path(oxid,host,"core","amph",[
      ["o2","lb","Lb","Leghemoglobin","Leghemoglobin + O₂ ⇌ oxy-leghemoglobin",{rev:true,proteins:[pdb("2GDM","Leghemoglobin","Lupinus luteus","Plant heme protein","Lb")],note:"Reversible binding keeps free oxygen low while maintaining oxygen delivery for respiration.",paper:6784058}],
      ["o2","bO","O₂ diffusion","Oxygen transfer","Free O₂ (host) → O₂ (bacteroid)",{transport:true,where:sym,proteins:[],note:"Only released oxygen is shown crossing the membranes. Leghemoglobin stays in the host."}]
    ]);
    path(oxid,side,"energy","cat",[
      ["red","pmf","Respiration","Microaerobic respiration","Reducing equivalents + O₂ → H₂O + proton gradient",{input:"bO",...et,multi:true,proteins:[pdbLookup("cbb₃-type terminal oxidase","cbb3 cytochrome oxidase")],note:"A high-affinity terminal oxidase allows respiration at the low free oxygen concentration compatible with nitrogenase."}],
      ["pmf","atp","ATP synthase","F₀F₁ ATP synthase","ADP + Pᵢ → ATP + H₂O",{crossType:"energy",proteins:[bactATP],note:ATPnote+" The E. coli structure represents a bacterial ATP synthase."}]
    ]);
    protein("ATP synthase","ATP","atp",2.04,-3.57,.76,"up");
    path(fix,bac,"amino","ana",[
      ["red","fd","Fd","Electron supply to nitrogenase","Oxidized carrier + e⁻ → reduced carrier",{...et,multi:true,proteins:[pdbLookup("Ferredoxin","nitrogen fixation ferredoxin")]}],
      ["n2","nh3","NifHDK","Molybdenum nitrogenase","N₂ + 8 H⁺ + 8 e⁻ + 16 ATP + 16 H₂O → 2 NH₃ + H₂ + 16 ADP + 16 Pᵢ",{input:"atp",links:["fd"],aux:["fd"],output:"h2",crossType:"energy",cofactor:"Fe protein, MgATP, P cluster and FeMo cofactor",paper:6784058,
        proteins:[pdb("1N2C","Nitrogenase complex","Azotobacter vinelandii","Homolog showing the Fe and MoFe proteins","NifHDK")],
        diagram:{left:[["n2gas","a b a-b"]],right:[["nh3gas","a b c d a-b a-c a-d","2 NH₃"],["h2gas","a-b"]],change:"Six electrons reduce N₂ to two ammonia molecules. Two more account for H₂ release."},
        note:"The Fe protein transfers one electron at a time to the MoFe protein. Each transfer uses at least two ATP. A full turnover requires eight transfers."}],
      ["nh3","nh4","N export","Fixed nitrogen transfer","NH₃ (bacteroid) + H⁺ (host) → NH₄⁺ (host)",{transport:true,where:sym,proteins:[],note:"Net transfer across the bacterial envelope and symbiosome membrane. The host assimilates the released nitrogen."}]
    ]);
    path("Host nitrogen assimilation",host,"amino","ana",[
      ["nh4","gln","GS","Glutamine synthetase","Glutamate + NH₄⁺ + ATP → glutamine + ADP + Pᵢ + H⁺",{links:["glu"],note:"Glutamate returns from the plastid to supply cytosolic GS. The return transporter is omitted.",proteins:hostProtein("Glutamine synthetase")}],
      ["gln","glnP","Gln transport","Glutamine import","Glutamine (cytosol) → glutamine (plastid)",{transport:true,where:"Plastid envelope",proteins:[]}],
      ["glnP","glu","GOGAT","Glutamate synthase","Glutamine + 2-oxoglutarate + NADH + H⁺ → 2 glutamate + NAD⁺",{input:"akg",where:"Host plastid",proteins:hostProtein("NADH glutamate synthase"),note:"One glutamate returns to GS. The second supplies nitrogen for biosynthesis."}]
    ]);
    topic("n2","Nitrogen · from air to amino acids",[
      ["Assimilate","NifHDK|N export|GS|Gln transport|GOGAT","Follow nitrogen into plant glutamate","The bacteroid reduces N₂. The plant captures nitrogen in glutamine and transfers its amide nitrogen to a carbon skeleton."],
      ["Hydrogen","NifHDK>h2","Account for all eight electrons","Six electrons reduce dinitrogen. The other two produce H₂, explaining the minimum cost of sixteen ATP per N₂."]
    ]);
    topic("mal","Malate · host contributions",[
      ["ATP","@sucrose|Glycolysis|PEPC|MDH|DctA|TCA|Respiration|ATP synthase|NifHDK","Supply energy for nitrogenase","The host sends carbon. Respiration uses reducing equivalents and oxygen to help power ATP synthesis."],
      ["Electrons","DctA|TCA|Fd|NifHDK","Supply low-potential electrons","Reduced carriers pass electrons to the Fe protein. Carbon supply supports both the ATP and electron needs of nitrogenase."]
    ]);
    topic("o2","Oxygen · buffer and supply",[
      ["Buffer","Lb","Bind free oxygen","Plant leghemoglobin binds oxygen reversibly and limits the free concentration around oxygen-sensitive nitrogenase."],
      ["Respiration","@lb|~Lb|O₂ diffusion|Respiration|ATP synthase","Deliver oxygen to respiration","Dissociation replenishes free oxygen as bacteroids consume it. The plant protein stays outside the bacterium."]
    ]);
    ctl("bO","NifHDK",-1,"Excess O₂","High free O₂ damages nitrogenase metal clusters.","mNodule",.25);
    ctl("atp","NifHDK",1,"ATP supply","The Fe protein uses MgATP for electron transfer to the MoFe protein.","mNodule",null,"Energy supply");
    state("balanced","Buffered O₂","Leghemoglobin keeps free O₂ low while supporting respiration. ATP and reduced carriers support nitrogen fixation.","mNodule",["Respiration","ATP synthase","NifHDK","GS"]);
    state("excess","Excess free O₂","Nitrogenase is sensitive to oxidation. Excess free O₂ reduces fixation and the supply of nitrogen to the host.","mNodule",[],["NifHDK","N export"]);
    state("lack","O₂ shortage","Respiration becomes oxygen-limited. Less ATP is available to support nitrogen fixation.","mNodule",[],["Respiration","ATP synthase","NifHDK"]);
    m.scene.guide=[["Carbon from the plant","Malate supplies the bacteroid with carbon.","DctA"],["Oxygen dilemma","Plant leghemoglobin buffers oxygen availability.","Lb"],["Eight transfers","Two ATP are consumed for each electron transferred.","NifHDK"],["Nitrogen for the plant","The host incorporates fixed nitrogen into glutamine.","GS"]];
    return m.scene;
  }

  return {bacterium:central(false),yeast:central(true),purpleBacteria:photo(false),greenSulfur:photo(true),rootNodule:nodule()};
})();

// The nitrogen cycle spans organisms. Its overview links into the cell maps.
const microbialView = (() => {
  const leaf = ["Leaf nitrate assimilation","plantLeaf","nh4S_leaf"];
  const topics = {
    cycle: {
      name:"Nitrogen cycle", title:"Where does the nitrogen in proteins come from?",
      source:"Ch. 22 · slides 2–4, 13–14", color:"#146f78", draw:cycle,
      steps:[
        ["Fixation","From air to ammonia","N₂ → NH₃  ·  NH₃ + H⁺ ⇌ NH₄⁺","Certain bacteria and archaea can reduce atmospheric N₂. Some live freely in soil or water. Others, such as rhizobia, live in root nodules and supply the plant directly."],
        ["Nitrification","Two oxidation steps","NH₄⁺ → NO₂⁻ → NO₃⁻","Nitrifying microbes oxidize ammonium to nitrite and then nitrite to nitrate. The oxidation releases energy. Plants can take up either nitrate or ammonium."],
        ["Assimilation","Nitrogen enters the food web","NO₃⁻ → NO₂⁻ → NH₄⁺ → amino acids","Plants reduce absorbed nitrate to ammonium before building amino acids. Animals obtain organic nitrogen through food. Follow this process in a leaf or trace amino nitrogen from muscle to liver."],
        ["Decay","Organic nitrogen returns to soil","Organic N → NH₄⁺","Decomposers release ammonium from nitrogenous waste and dead organisms. This process, called ammonification, makes nitrogen available for another round of uptake or nitrification."],
        ["Denitrification","Back to the atmosphere","NO₃⁻ → NO₂⁻ → NO → N₂O → N₂","Where oxygen is scarce, some microbes use nitrate as an electron acceptor. Complete denitrification releases nitrogen gas, returning fixed nitrogen to the atmosphere."]
      ],
      links:[["Explore a legume nodule","rootNodule"],["Bacterial ammonia assimilation","bacterium","glu"],leaf,["Muscle nitrogen to urea","nitrogen"]]
    },
  };

  let key="cycle", step=0, timer=null, dialog, prior=null;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const topic=()=>topics[key];
  const ink="#21364a", soft="#506477", pine="#166e59", blue="#2c6199", plum="#705191", amber="#a25a1a", red="#a73f46";
  const hues={pine,blue,plum,amber,red,soft};
  const markers=Object.entries(hues).map(([id,fill])=>`<marker id="mb-${id}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto"><path d="M0 0 10 5 0 10 2.4 5Z" fill="${fill}"/></marker>`).join("");
  function gradient(name,a,b){
    return `<linearGradient id="mb-${name}" x1="0" y1="0" x2=".65" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  }
  const defs=markers+gradient("sky","#e4f4fb","#f8fcff")+gradient("soil","#fcf6ea","#f5e9d7")+
    gradient("sage","#f1fbf6","#dbefe6");
  const t=(x,y,str,size=19,c=ink,w=620,anchor="middle")=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" font-weight="${w}" text-anchor="${anchor}">${str}</text>`;
  const sub=(x,y,str,c=soft)=>t(x,y,str,16,c,520);
  const paint=name=>name.startsWith("#")||name==="none"?name:`url(#mb-${name})`;
  const oval=(x,y,rx,ry,fill,stroke="none",sw=1.6)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${paint(fill)}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const line=(d,c,sw=2,fill="none",extra="")=>`<path d="${d}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="${paint(fill)}" ${extra}/>`;
  function flow(d,h="pine",dash=false){
    const c=h==="inhibit"?red:hues[h];
    return `<g class="mb-flow">${line(d,c,2.6,"none",`marker-end="url(#mb-${h})" ${dash?'stroke-dasharray="5 6"':""}`)}
      ${line(d,"transparent",19)}${timer!==null && !motion.matches && h!=="inhibit"?`<circle class="mb-pulse" r="5" fill="${c}" stroke="white" stroke-width="2"><animateMotion path="${d}" dur="2.2s" repeatCount="indefinite"/></circle>`:""}</g>`;
  }
  function part(n,markup){
    return `<g class="mb-part ${n===step?"mb-active":""}" data-part="${n}"><title>${topic().steps[n][0]}</title>${markup}</g>`;
  }
  function rod(x,y,a=0,scale=1){
    return `<g transform="translate(${x},${y}) rotate(${a}) scale(${scale})">
      <rect x="-23" y="-10" width="46" height="20" rx="10" fill="url(#mb-sage)" stroke="#509787" stroke-width="1.8"/>
      ${line("M-15 2Q-14 -7 -8 0T2 0T12 0","#479481",1.6)}${oval(16,2,2,2,"#479481")}</g>`;
  }
  function sprout(x,y,scale=1){
    return `<g transform="translate(${x},${y}) scale(${scale})">
      ${line("M0 0Q-2 -33 6 -63M0 -17Q-26 -25 -40 -32M1 -33Q17 -50 40 -48","#49835a",3)}
      ${line("M-1 -15Q-6 -46 -48 -37Q-27 -8 -1 -15M2 -32Q11 -64 47 -52Q31 -27 2 -32","#4c9065",1.7,"#abd6a3")}
      ${line("M-1 -15L-35 -32M2 -32L34 -48","#4c9065",1.4)}</g>`;
  }
  function cycle(){
    return `<rect width="720" height="410" fill="url(#mb-sky)"/>`+
      line("M-2 217 Q129 197 261 217 T511 218 T722 216 V412 H-2Z","#ebdbc2",1.8,"soil")+
      line("M-2 217 Q129 197 261 217 T511 218 T722 216","#c2d7ae",4)+
      t(360,35,"Atmosphere",16,soft,550)+t(360,73,"N₂",34,blue,720)+
      part(0,flow("M321 58 C165 58 109 120 109 250","blue")+t(94,73,"N₂ fixation",19,blue)+
        rod(61,154,-32,.84)+rod(65,182,25,.66)+rod(164,162,36,.74)+sub(111,311,"Ammonium"))+
      part(1,t(111,280,"NH₄⁺",25,blue)+flow("M167 294Q206 345 307 346","blue")+
        t(360,355,"NO₂⁻",24,blue)+flow("M409 346Q512 345 566 293","blue")+
        t(609,280,"NO₃⁻",25,blue)+sub(609,311,"Nitrate")+t(360,392,"Nitrification",19,blue)+
        rod(226,366,-14,.67)+rod(488,366,14,.67))+
      part(2,sprout(295,149,.8)+t(295,174,"Plant N",19,pine)+
        `<g transform="translate(420,123)" fill="#c6d7e7" stroke="#557894" stroke-width="1.8">
          <path d="M-33 6 Q-25 -13 -5 -10 Q11 -8 15 -19 Q21 -28 29 -20 L38 -11 Q39 -7 29 -6 L20 -6 Q12 5 14 12 L20 23 L14 23 L4 12 L-16 10 L-24 23 L-32 23 L-24 9 Z"/>
          <path d="M18 -18 Q3 -35 9 -40 Q15 -41 23 -22 M22 -23 Q17 -43 22 -44 Q30 -43 27 -22"/>
          <circle cx="28" cy="-15" r="1.7" fill="#557894"/><circle cx="-32" cy="2" r="5"/></g>`+
        t(421,174,"Animal N",19,pine)+flow("M337 137H379")+sub(358,116,"Food",pine)+
        flow("M141 250Q170 176 242 161")+flow("M571 262C536 195 375 211 326 181")+
        t(522,191,"Assimilation",17,pine))+
      part(3,flow("M442 184C455 318 199 265 161 273","amber")+flow("M294 183Q277 232 163 258","amber")+
        t(334,311,"Ammonification",17,amber)+rod(209,223,-14,.53)+rod(331,244,31,.53))+
      part(4,flow("M612 250 C612 120 557 58 398 58","plum")+t(624,73,"Denitrification",19,plum)+
        rod(655,152,36,.85)+rod(650,181,-18,.62));
  }
  const el=selector=>dialog.querySelector(selector);
  function setHash(hash){
    try{history.replaceState(null,"",hash||"#overview");}catch(_){}
  }
  function renderStep(){
    const {steps,draw}=topic(),[,heading,eq,detail]=steps[step];
    for(const b of dialog.querySelectorAll("[data-step]"))b.setAttribute("aria-current",+b.dataset.step===step?"step":"false");
    const svg=el("svg");
    svg.setAttribute("aria-label",[topic().name,heading].filter(Boolean).join(" · "));
    svg.innerHTML=`<defs>${defs}</defs>${draw()}`;
    el(".mb-count").textContent=`${step+1} / ${steps.length}`;
    el("[data-go=play]").textContent=timer!==null?"Pause":"Play";
    const formula=eq.replace(/(\d+) (?=[A-Za-z])/g,"$1\u00a0");
    el(".mb-note").innerHTML=`<h3>${heading}</h3><p class="mb-eq">${formula}</p><p>${detail}</p>`;
  }
  function stop(){clearInterval(timer);timer=null;}
  function jump(n){
    stop();
    step=(n+topic().steps.length)%topic().steps.length;
    renderStep();
  }
  function play(){
    if(timer!==null)return jump(step);
    if(step===topic().steps.length-1)step=0;
    timer=setInterval(()=>{
      if(step===topic().steps.length-1)stop();
      else step++;
      renderStep();
    },6000);
    renderStep();
  }
  const aliases={fixation:"rootNodule",gs:"bacterium",respiration:"bacterium",fermentation:"yeast",light:"purpleBacteria"};
  const picker=document.getElementById("microPicker");
  function sync(scene){
    picker.value=Object.hasOwn(microbeScenes,scene)?scene:"";
    picker.parentElement.classList.toggle("active",Boolean(picker.value));
    if(!CSS.supports("field-sizing","content"))picker.style.width=(picker.selectedOptions[0].text.length*.51+2.1)+"em";
    const nav=picker.closest("nav");
    if(picker.value)nav.scrollLeft=nav.scrollWidth;
  }
  function compare(node){
    const pair=({
      pyr_mc:["yeast","yeast fermentation"],pyrC:["yeast","yeast fermentation"],
      nh4S_leaf:["bacterium","bacterial GS"],pqh2:["purpleBacteria","purple bacteria"],
      qh2:[activeSceneId==="bacterium"?"yeast":"bacterium",activeSceneId==="bacterium"?"yeast respiration":"bacterial respiration"],
      qh2_s:["bacterium","bacterial respiration"],
      pyr:activeSceneId==="yeast"?["muscle","muscle lactate"]:null,
      rc:activeSceneId==="greenSulfur"?["purpleBacteria","P870"]:["greenSulfur","P840"],
      n2:["bacterium","bacterial GS"],glu:activeSceneId==="bacterium"?["rootNodule","root nodules"]:null
    })[node];
    return pair?'<button type="button" class="fuel-related" data-micro="'+pair[0]+'" data-compare="true">Compare '+pair[1]+' ↗</button>':"";
  }
  function show(id,trace=false){
    if(Object.hasOwn(aliases,id))id=aliases[id];
    if(Object.hasOwn(SCENES,id)){
      const target=trace && ({yeast:activeSceneId==="bacterium"?"qh2":"pyr",bacterium:fuel?.topic?.node==="qh2"||fuel?.topic?.node==="qh2_s"?"qh2":"glu",purpleBacteria:"rc",greenSulfur:"rc",rootNodule:"n2",muscle:"pyr_mc"})[id];
      close(false);
      activateScene(id);
      if(target)openFuel("high",reduceMotion,target);
      return;
    }
    sync(activeSceneId);
    stop();
    key=id;step=0;
    if(!dialog.open){
      prior={hash:location.hash.startsWith("#microbes")?"#overview":location.hash,
        title:document.title, resume:fuel && !fuel.paused ? fuel : null};
      if(prior.resume){fuel.paused=true;runFuelClock();}
    }
    const item=topic();
    dialog.style.setProperty("--tone",item.color);
    document.title=`Metabolic Network · ${item.name}`;
    setHash("#microbes-"+key);
    el("select").value=key;
    for(const b of dialog.querySelectorAll("[data-topic]"))b.setAttribute("aria-pressed",String(b.dataset.topic===key));
    el("h2").textContent=item.title;
    el(".mb-steps").innerHTML=item.steps.map(([name],i)=>`<button type="button" data-step="${i}"><span>${i+1}</span>${name}</button>`).join("");
    el(".mb-links").innerHTML=item.links.map(([name],i)=>`<button type="button" data-link="${i}">${name} <span aria-hidden="true">↗</span></button>`).join("");
    el(".mb-source").textContent="Course slides · "+item.source;
    renderStep();
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
    if(document.activeElement===el("select")||document.activeElement===el(`[data-topic="${key}"]`))return;
    (matchMedia("(max-width: 960px)").matches?el("select"):el(`[data-topic="${key}"]`)).focus({preventScroll:true});
  }
  function close(restore=true){
    if(!dialog.open)return;
    stop();
    dialog.close();
    el("svg").replaceChildren();
    document.title=prior.title;
    if(restore){
      setHash(prior.hash);
      if(prior.resume && prior.resume===fuel){fuel.paused=false;runFuelClock();}
    }
    prior=null;
  }
  function follow(i){
    const [,dest,node,branch=0,index=0]=topic().links[i];
    if(Object.hasOwn(topics,dest))return show(dest);
    close(false);
    if(node){
      activateScene(dest);
      openFuel("high",reduceMotion,node,branch,index);
    }else if(Object.hasOwn(SCENES,dest))activateScene(dest);
    else startGuidedTour(dest);
  }
  function route(hash){
    const id=hash==="microbes"?"cycle":hash.startsWith("microbes-")?hash.slice(9):"";
    if(Object.hasOwn(aliases,id)){show(id);return true;}
    if(!Object.hasOwn(topics,id)){
      close(false);return false;
    }
    if(!dialog.open)activateScene("overview",false);
    show(id);
    return true;
  }
  function init(){
    dialog=document.createElement("dialog");
    dialog.id="microbes";
    dialog.setAttribute("aria-labelledby","mb-title");
    const options=[...Object.entries(topics),...Object.entries(microbeScenes).map(([id,m])=>[id,{name:m.title}])];
    for(const [id,m] of [...options.slice(1),options[0]])picker.add(new Option(m.name,id));
    picker.addEventListener("change",()=>show(picker.value));
    dialog.innerHTML=`<header><strong>Microbes</strong>
      <nav aria-label="Microbial processes">${options.map(([id,m])=>`<button type="button" data-topic="${id}">${m.name}</button>`).join("")}</nav>
      <select aria-label="Microbial process">${options.map(([id,m])=>`<option value="${id}">${m.name}</option>`).join("")}</select>
      <button type="button" data-go="close" aria-label="Close microbes">×</button></header>
      <div class="mb-main"><h2 id="mb-title"></h2>
      <div class="mb-grid"><div class="mb-figure">
      <svg role="img" viewBox="0 0 720 410" xmlns="http://www.w3.org/2000/svg"></svg>
      <div class="mb-steps" role="group" aria-label="Select a process"></div>
      </div><div class="mb-detail">
      <div class="mb-player"><b class="mb-count"></b><button type="button" data-go="prev" aria-label="Previous step">‹</button><button type="button" data-go="play">Play</button><button type="button" data-go="next" aria-label="Next step">›</button></div>
      <div class="mb-note" aria-live="polite" aria-atomic="true"></div>
      <div class="mb-links"></div></div></div><div class="mb-source"></div></div>`;
    document.body.append(dialog);
    document.addEventListener("click",event=>{
      const opener=event.target.closest("[data-micro]");
      if(opener && !dialog.open)show(opener.dataset.micro,opener.dataset.compare==="true");
    });
    for(const g of document.querySelectorAll(".ov-node[data-micro]")){
      g.addEventListener("keydown",e=>{
        if(e.key==="Enter"||e.key===" "){e.preventDefault();show(g.dataset.micro);}
      });
    }
    el("select").addEventListener("change",e=>show(e.target.value));
    dialog.addEventListener("cancel",e=>{e.preventDefault();close();});
    dialog.addEventListener("keydown",e=>{
      e.stopPropagation();
      if(e.target.matches("select")||e.altKey||e.metaKey||e.ctrlKey)return;
      if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
        e.preventDefault();jump(step+(e.key==="ArrowLeft"?-1:1));
      }
    });
    dialog.addEventListener("click",event=>{
      event.stopPropagation();
      const target=event.target.closest("button,[data-part]");
      if(!target)return;
      const data=target.dataset;
      if(data.topic)return show(data.topic);
      if(data.link!==undefined)return follow(+data.link);
      if(data.step!==undefined||data.part!==undefined)return jump(Number(data.step??data.part));
      if(data.go==="close")close();
      if(data.go==="play")play();
      if(data.go==="prev"||data.go==="next")jump(step+(data.go==="next"?1:-1));
    });
    motion.addEventListener("change",()=>{if(dialog.open)renderStep();});
    document.addEventListener("visibilitychange",()=>{if(document.hidden && timer!==null)jump(step);});
  }
  return {init,route,compare,sync};

})();

// ===== Multi-Scene Router (Overview <-> Human Liver <-> Plant Leaf) =====
const DEFAULT_GROUP_LABELS = Object.fromEntries(Object.entries(groups).map(([k, v]) => [k, v.name]));
let activeSceneId = "overview";
let searchItems = [];

function clonePlain(obj) {
  return JSON.parse(JSON.stringify(obj));
}
function replaceObj(dst, src) {
  for (const k of Object.keys(dst)) delete dst[k];
  Object.assign(dst, src);
}
function replaceArr(dst, src) {
  dst.splice(0, dst.length, ...src);
}

// Snapshot the complete verified Human Hepatocyte scene right after all Liver blocks load
const LIVER_SCENE = {
  id: "liver",
  title: "Human Hepatocyte",
  panelTitle: "Hormones & States",
  panelContext: "Liver · one hormone or state at a time",
  panelEmptyText: "Choose a hormone or state to see its mapped effects.",
  panelHelp: "Line styles show qualitative changes in activity, expression or flux. Open a reaction for the mechanism.",
  mapKeyHtml: '<span><strong>→</strong> Forward</span><span><strong>⇌</strong> Reversible</span><span><strong>┄&gt;</strong> Membrane transport</span><span><strong>─·─&gt;</strong> Multiple steps (condensed)</span><span><strong>⇒</strong> Electron flow / OXPHOS</span><span><strong>···</strong> Co-substrate / product</span></div><p>Drag to pan · Scroll to zoom · Click any metabolite, reaction, OXPHOS complex or compartment</p><p>Human hepatocyte schematic spanning Carbohydrate, Lipid, Amino Acid, Nucleotide and Energy metabolism across Cytosol, ER lumen, Mitochondrial IMS, Inner Membrane and Matrix.</p><p>Use the top bar to filter by Pathway, toggle Regulation arcs, Catabolic vs Anabolic flow, categorized Cross-links, or single-hormone overlays.</p>',
  groupLabels: DEFAULT_GROUP_LABELS,
  nodes: clonePlain(nodes),
  reactions: clonePlain(reactions),
  anatomy: clonePlain(anatomy),
  zones: clonePlain(zones),
  pathwayCaptions: clonePlain(pathwayCaptions),
  controls: clonePlain(controls),
  hormones: clonePlain(hormones),
  guide: clonePlain(guide),
  pathwayCatalog: pathwayCatalog.slice(),
  outerEnvelope: clonePlain(outerEnvelope),
  innerEnvelope: clonePlain(innerEnvelope),
  drawOrganelle: null,
  boundsExtras: null
};

const SCENES = {
  liver: LIVER_SCENE,
  muscle: MUSCLE_SCENE,
  plantLeaf: PLANT_LEAF_SCENE,
  c4Leaf: C4_LEAF_SCENE,
  camLeaf: CAM_LEAF_SCENE,
  plantSeed: PLANT_SEED_SCENE,
  ...microbeScenes
};

function currentScene() {
  return SCENES[activeSceneId] || SCENES.liver;
}

function rebuildSearchItems() {
  searchItems = [
    ...Object.entries(nodes).map(([id,n])=>({
      type:"node",id,title:n.label || n.name,
      sub:`Metabolite · ${groups[n.group].name} · ${n.location}`,
      terms:[n.name,n.label,/glyceraldehyde 3-phosphate/i.test(n.name)?"GA3P":"",...(commonNames[nodeMolecule(id)]||[])].filter(Boolean).map(searchKey),
      hay:searchKey(n.name+" "+n.location)
    })),
    ...reactions.map((r,i)=>{
      const identifiers=proteinEntries(r).flatMap(e=>[e.id,e.accession,e.name]).filter(Boolean);
      return {type:"reaction",id:i,title:`${r.code} — ${r.name}`,
        sub:`${r.pathway || groups[r.group].name} · ${r.where}`,
        terms:[r.code,r.name,...(r.machinery?.split(" · ")||[]),...identifiers].map(searchKey),
        hay:searchKey([r.pathway,r.eq,r.where].join(" "))};
    })
  ];
}

function rebuildControlsRuntime() {
  controlItems.splice(0, controlItems.length, ...controls.map((c, k) => ({
    ...c,
    index: reactions.findIndex(r => r.code === c.target),
    k
  })));
  regulatedRxnSet.clear();
  for (const c of controlItems) {
    if (c.index >= 0) regulatedRxnSet.add(c.index);
    else console.warn("Control target not found:", c.target);
  }
  for (const c of controlItems) {
    const localSiblings = controlItems.filter(o => o.index === c.index && !(o.src && o.arc != null));
    c.localSlot = localSiblings.indexOf(c);
    c.localCount = localSiblings.length;
  }
}

function rebuildSceneDOM(scene) {
  // 1. Rebuild floating DOM labels (nodes, reactions, compartments, controls)
  labels.innerHTML = "";
  const newNodeLabels = Object.fromEntries(
    Object.entries(nodes).map(([id, n]) => [id, makeLabel("node", id, n.label || n.name, n.name, n.group)])
  );
  replaceObj(nodeLabels, newNodeLabels);

  const newEdgeLabels = reactions.map((r, i) =>
    makeLabel("reaction", i, r.multi ? r.code + " ⋯" : r.code, r.name, r.group)
  );
  replaceArr(edgeLabels, newEdgeLabels);

  const newAnatomyLabels = Object.fromEntries(
    Object.entries(anatomy).map(([id, part]) => {
      const button = makeLabel("compartment", id, part.name, part.name, "core");
      button.classList.add("anatomy-tag");
      button.style.setProperty("--color", part.color);
      return [id, button];
    })
  );
  replaceObj(anatomyLabels, newAnatomyLabels);

  rebuildControlsRuntime();
  const newCtlLabels = controlItems.map(c => {
    const grp = reactions[Math.max(0, c.index)]?.group || "core";
    const button = makeLabel("reaction", Math.max(0, c.index), `${c.sign > 0 ? "⊕" : "⊖"} ${c.label}`, `${c.label} ${c.sign > 0 ? "activates" : "inhibits"} ${c.target}`, grp);
    button.classList.add("ctl");
    button.dataset.sign = String(c.sign);
    button.dataset.ctl = "1";
    return button;
  });
  replaceArr(ctlLabels, newCtlLabels);

  // 2. Rebuild legend group pills (only show groups present in this scene + custom group names)
  const usedGroups = new Set([...Object.values(nodes).map(n => n.group), ...reactions.map(r => r.group)]);
  for (const [gid, gobj] of Object.entries(groups)) {
    gobj.name = scene.groupLabels?.[gid] || DEFAULT_GROUP_LABELS[gid];
  }
  for (const item of legend.children) {
    if(item.dataset.layer==="reg")item.hidden=!controls.length;
    if(item.dataset.layer==="cross")item.hidden=!reactions.some(isCross);
    const gid = item.dataset.group;
    if (gid !== undefined) {
      item.hidden = !usedGroups.has(gid);
      item.innerHTML = `<i class="dot" style="--color:${groups[gid].color}"></i>${groups[gid].name}`;
      item.setAttribute("aria-pressed", "false");
    }
  }

  // 3. Rebuild Pathway selector dropdown
  pathSelect.innerHTML = '<option value="">Pathway: All</option>' +
    pathwayCatalog.map(([k, label]) => `<option value="${k}">${label}</option>`).join("");
  pathSelect.value = "";

  // 4. Rebuild Hormones / Light-Dark panel
  document.querySelector("#hormonePanelTitle").textContent = scene.panelTitle;
  document.querySelector("#hormoneContext").textContent = scene.panelContext;
  document.querySelector("#hormoneHelp").innerHTML = scene.panelHelp;
  hormoneOptions.innerHTML = "";
  for (const k of Object.keys(hormoneButtons)) delete hormoneButtons[k];
  for (const family of [...new Set(Object.values(hormones).map(h => h.family))]) {
    const section = document.createElement("section");
    section.className = "hormone-group";
    const heading = document.createElement("h3");
    heading.textContent = family;
    const options = document.createElement("div");
    options.className = "hormone-options";
    options.setAttribute("role", "group");
    options.setAttribute("aria-label", family);
    for (const [id, hormone] of Object.entries(hormones).filter(([, h]) => h.family === family)) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = hormone.name;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {setHormone(activeHormone === id ? null : id);revealSignal();});
      options.append(button);
      hormoneButtons[id] = button;
    }
    section.append(heading, options);
    hormoneOptions.append(section);
  }
  setHormone(null);

  // 5. Rebuild Interconnections guide panel
  const gList = document.querySelector("#guideList");
  gList.innerHTML = "";
  document.querySelector(".guide-count").textContent = String(guide.length);
  for (const [title, text, code] of guide) {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<b>${title}</b><small>${text}</small>`;
    button.addEventListener("click", () => {
      if (width < 700) document.querySelector("#guidePanel").open = false;
      guideTarget(code);
    });
    gList.append(button);
  }

  // 6. Update Map key
  const mk = document.querySelector(".map-key");
  if (mk) {
    const homologs = reactions.flatMap(r => proteinEntries(r).filter(e => e.plantQuery).map(e => e.glyph));
    mk.innerHTML = `<summary>Map key</summary>
      <div class="protein-setting"><strong>Protein display</strong>${proteinStyleControl()}</div>
      <p><b>Bold</b> metabolite names serve as landmarks. <code>Enzymes and transporters</code> use smaller type. <i>Compartment names</i> appear in italics.</p>
      ${homologs.length ? `<p>Human structures illustrate plant mitochondrial complexes ${homologs.join(" and ")}. Click either complex for its PDB entry.</p>` : ""}
      <div class="key">${scene.mapKeyHtml}`;
  }

  // 7. Rebuild search index
  rebuildSearchItems();
}

function activateScene(sceneId, updateHash = true, fromTour = false) {
  if(fuel)closeFuel(false);
  fuelTrigger.hidden=!fateLibrary[sceneId];
  if (!fromTour) dismissGuidedTour({changingScene:true});
  if (sceneId !== "overview" && !SCENES[sceneId]) sceneId = "overview";
  clearSearch();
  resetPointers();
  showFilters(false);
  showOverviewOrgan(null);
  for(const panel of mapPanels){panel.open=false;panel.scrollTop=0;}
  activeSceneId = sceneId;
  microbialView.sync(sceneId);

  // Update top scene switcher buttons
  document.querySelectorAll(".scene-nav button[data-scene]").forEach(btn => {
    btn.setAttribute("aria-pressed", String(btn.dataset.scene === sceneId));
    if(btn.dataset.scene===sceneId) {
      const nav=btn.parentElement;
      nav.scrollLeft=btn.offsetLeft-nav.clientWidth/2+btn.offsetWidth/2;
    }
  });

  if (updateHash) {
    try { history.replaceState(null, "", "#" + sceneId); } catch (_) {}
  }

  const ovLayer = document.querySelector("#overviewLayer");
  const isOverview = sceneId === "overview";
  if (ovLayer) ovLayer.hidden = !isOverview;

  const cellHudSelectors = ["#scene", "#labels", "#calloutLink", "#legend", ".toolbar", "#zoomLevel", "#layerKey", "#guidePanel", "#hormonePanel", ".map-key", "#selectionCard"];
  for (const sel of cellHudSelectors) {
    const el = document.querySelector(sel);
    if (el) el.classList.toggle("scene-hidden", isOverview);
  }

  if (isOverview) {
    closePopup();
    document.title = "Metabolic Network · Overview";
    renderOverviewFlows();
    ovLayer.scrollTop=0;
    return;
  }

  // Swap scene data into live containers
  const scene = SCENES[sceneId];
  document.title = `Metabolic Network · ${scene.title}`;
  closePopup();
  activeGroup = null;
  activePathway = null;
  activeHormone = null;
  layers.reg = false;
  layers.mode = false;
  layers.cross = false;
  document.querySelectorAll(".layer-button").forEach(b => b.setAttribute("aria-pressed", "false"));
  const hp = document.querySelector("#hormonePanel");
  const gp = document.querySelector("#guidePanel");
  if (hp) hp.open = false;
  if (gp) gp.open = false;

  replaceObj(nodes, clonePlain(scene.nodes));
  replaceArr(reactions, clonePlain(scene.reactions));
  replaceObj(anatomy, clonePlain(scene.anatomy));
  replaceArr(zones, clonePlain(scene.zones));
  replaceArr(pathwayCaptions, clonePlain(scene.pathwayCaptions));
  replaceArr(controls, clonePlain(scene.controls));
  replaceObj(hormones, clonePlain(scene.hormones));
  replaceArr(guide, clonePlain(scene.guide));
  replaceArr(pathwayCatalog, scene.pathwayCatalog.slice());
  replaceArr(outerEnvelope, scene.outerEnvelope ? clonePlain(scene.outerEnvelope) : []);
  replaceArr(innerEnvelope, scene.innerEnvelope ? clonePlain(scene.innerEnvelope) : []);

  rebuildSceneDOM(scene);
  updateLayerKey();

  // Reset bounds & camera cleanly, and sync canvas size immediately (crucial when leaving Overview)
  mapBounds = null;
  namePlan = null;
  camera.zoom = 1; camera.panX = 0; camera.panY = 0;
  target.zoom = 1; target.panX = 0; target.panY = 0;
  const b = canvas.getBoundingClientRect();
  if (b.width > 0 && b.height > 0) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = b.width; height = b.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  render();
}

function initSceneRouter() {
  initOverviewLayer();
  microbialView.init();
  document.querySelectorAll(".scene-nav button[data-scene]").forEach(btn => {
    btn.addEventListener("click", () => {
      const next=btn.dataset.scene;
      const glucose=fuel && !fuel.topic && isFuelScene(next);
      const calvin=fuel?.topic?.kind===calvinLabel && fateLibrary[next]?.find(h=>h.kind===calvinLabel);
      const keep=glucose || calvin?{key:fuel.key,paused:fuel.paused,topic:calvin?.node,
        variant:calvin?Math.max(0,calvin.choices.findIndex(c=>c.label===fuel.choice.label)):0}:null;
      activateScene(next);
      if(keep)openFuel(keep.key,keep.paused,keep.topic,keep.variant);
    });
  });
  initGuidedTours();
  const routeFromHash = () => {
    const hash = location.hash.slice(1);
    if (hash==="fasn") {
      activateScene("liver",false);
      requestAnimationFrame(()=>{if(location.hash==="#fasn")openFuel("high",reduceMotion,"fasAcyl")});
      return;
    }
    if (microbialView.route(hash)) return;
    if (hash.startsWith("tour-") && startGuidedTour(hash.slice(5))) return;
    const scene = hash === "overview" || Object.hasOwn(SCENES,hash) ? hash : "overview";
    activateScene(scene, false);
  };
  window.addEventListener("hashchange", routeFromHash);
  routeFromHash();
}

renderInspector();
initSceneRouter();
