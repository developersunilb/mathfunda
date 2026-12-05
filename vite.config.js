import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";

const page = (name) => fileURLToPath(new URL(`./${name}.html`, import.meta.url));

export default defineConfig({
  base: "/mathfunda/",
  build: {
    rollupOptions: {
      input: {
        index: page("index"),
        studio: page("studio"),
        learn: page("learn"),
        reader: page("reader"),
        diagnostic: page("diagnostic"),
        flashcards: page("flashcards"),
        formulas: page("formulas"),
        vocabulary: page("vocabulary"),
        examPapers: page("exam-papers"),
        pilot: page("pilot"),
        pilotPersonalisedPath: page("pilot-personalised-path"),
        methods: page("methods"),
        admin: page("admin"),
        parent: page("parent"),
        confirmation: page("confirmation"),
        pilottest: page("pilottest"),
        studyPlanPersonalized: page("study-plan-personalized"),
        teaching: page("teaching"),
      },
    },
  },
  plugins: [],
});
