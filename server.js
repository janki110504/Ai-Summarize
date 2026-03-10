const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(cors());
app.use(bodyParser.json());

/* serve static files */
app.use(express.static(path.join(__dirname)));

/* AI summarize route */
app.post("/summarize", (req, res) => {

    let text = req.body.text;

    let sentences = text.match(/[^\.!\?]+[\.!\?]+/g);

    let words = text.toLowerCase().replace(/[^\w\s]/g, "").split(" ");

    let stopWords = ["the", "is", "in", "and", "to", "of", "a", "for", "on", "with", "as", "by", "an", "at", "be"];

    let wordFreq = {};

    words.forEach(word => {
        if (!stopWords.includes(word)) {
            wordFreq[word] = (wordFreq[word] || 0) + 1;
        }
    });

    /* sentence scoring */

    let sentenceScores = sentences.map(sentence => {

        let score = 0;

        let sentenceWords = sentence.toLowerCase().replace(/[^\w\s]/g, "").split(" ");

        sentenceWords.forEach(word => {
            if (wordFreq[word]) {
                score += wordFreq[word];
            }
        });

        return { sentence: sentence, score: score };

    });

    sentenceScores.sort((a, b) => b.score - a.score);

    /* top sentences */

    let summary = sentenceScores.slice(0, 3).map(s => s.sentence);

    /* keywords */

    let keywords = Object.keys(wordFreq)
        .sort((a, b) => wordFreq[b] - wordFreq[a])
        .slice(0, 5);

    res.json({ summary: summary, keywords: keywords });

});

/* start server */
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});