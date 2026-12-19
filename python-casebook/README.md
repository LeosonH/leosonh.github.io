# Lion Coffee Python Casebook

A Python practice app for data science mentees. Nine short analyses from a fictional coffee company each run without an error and give the wrong answer: three pandas notebooks, three A/B test analyses and three matplotlib charts. Learners find the bug, fix it, and get the fix checked automatically. Python (Pyodide 0.29.5 with pandas 2.3 and matplotlib) runs in the learner's browser, so there's no server.

Made by Leoson Hoay. [LinkedIn](https://www.linkedin.com/in/leoson-hoay/) · [MentorCruise](https://mentorcruise.com/mentor/leosonhoay/)

## Host it

This is a plain folder of static files. Serve it from any static host (GitHub Pages, Netlify, Cloudflare Pages). To preview it locally, run `python3 -m http.server 8000` in this folder and open http://localhost:8000. Opening index.html straight from disk won't work.

Pyodide, pandas and matplotlib (about 35 MB) download from cdn.jsdelivr.net on first visit, so learners need internet access.

## Files

- `index.html`: the app
- `cases.js`: sections, broken code, hints, reference solutions and takeaways. Keep exercise ids stable when you edit, or learners lose saved work.
- `harness.js`: the Python that loads the data, runs learner code, draws charts and checks each fix against the reference solution
- `data/*.csv`: the Lion Coffee dataset (the same one as the SQL Casebook), plus two A/B test datasets
- `gen_experiments.py`: regenerates the two A/B test datasets (not needed to run the app)

## Progress

Progress (fixed notebooks and code) is saved in each learner's browser. "Export progress" produces a plain-text report of each changed notebook's code and output to send to a mentor.

Lion Coffee Co., its people and all data are fictional.
