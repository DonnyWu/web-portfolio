import React, { useState } from "react";
import InfoModal from "./Modals/InfoModal";
import JobSeekerCover from "../projects/jobseeker-cover.jpg";
import JobSeekerPoster from "../projects/jobseeker-poster.jpg";
import JobSeekerTrailer from "../projects/jobseeker-trailer.mp4";
import StockSeekerCover from "../projects/stockseeker-cover.jpg";
import StockSeekerPoster from "../projects/stockseeker-poster.jpg";
import StockSeekerTrailer from "../projects/stockseeker-trailer.mp4";

const Project = () => {
  const [openModal0, setOpenModal0] = useState(false);
  const [openModal1, setOpenModal1] = useState(false);
  const [openModal2, setOpenModal2] = useState(false);
  return (
    // #24305E
    // #374785
    <div
      name="projects"
      className="w-full min-h-screen pt-20 text-gray-300"
      style={{ background: 'linear-gradient(180deg, #24305E 0%, #24305E 10%, #374785 100%)' }}
    >
      <div className="max-w-[1000px] mx-auto p-4 flex flex-col justify-center w-full h-full">
        <div className="pb-8">
          <p className="text-4xl font-bold text-gray-300">
            Projects
          </p>
          <p></p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">

          <div
            style={{ backgroundImage: `url(${JobSeekerCover})` }}
            className="shadow-lg shadow-[#040c16] group container rounded-md flex justify-center items-center mx-auto content-div"
          >
            <div>
              <InfoModal
                open={openModal0}
                onClose={() => setOpenModal0(false)}
                video={JobSeekerTrailer}
                poster={JobSeekerPoster}
                title="JobSeeker"
                caption="Official trailer, 2026"
              >
                <p>{'•'}Built a full job hunt app in Python and Streamlit: it searches five job boards at once, merges duplicate postings and ranks every job against your résumé</p>
                <p>{'•'}Designed a 0–100 match score from an LLM's structured output, weighted across keywords, seniority, title and education, and capped when a hard requirement is missed</p>
                <p>{'•'}Defended the AI pipeline against prompt injection: postings with hidden instructions for AI are flagged, and scraped text is always treated as untrusted data</p>
                <p>{'•'}Kept scoring reliable on a free API tier by pacing requests to the rate limit, retrying failures and caching every score</p>
                <p>{'•'}Added résumé parsing, tailored application answers and an application tracker, with data stored in a local SQLite database and 489 automated tests</p>
                <p>
                  <a className="modalLink" href="https://github.com/DonnyWu/JobSeeker" target="_blank" rel="noreferrer">View the code on GitHub</a>
                </p>
              </InfoModal>
              <div className="opacity-0 group-hover:opacity-100 focus-within:opacity-100 flex flex-col items-center">
                <span className="text-2xl font-bold text-white tracking-wider text-center">
                  JobSeeker
                </span>
                <div>
                  <button onClick={() => setOpenModal0(true)} className="text-center rounded-lg px-4 py-3 m-2 bg-white text-gray-700 font-bold text-lg content-center">Description</button>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{ backgroundImage: `url(${StockSeekerCover})` }}
            className="shadow-lg shadow-[#040c16] group container rounded-md flex justify-center items-center mx-auto content-div"
          >
            <div>
              <InfoModal
                open={openModal1}
                onClose={() => setOpenModal1(false)}
                video={StockSeekerTrailer}
                poster={StockSeekerPoster}
                title="StockSeeker"
                caption="Official trailer, 2026"
              >
                <p>{'•'}Built a stock screener in Python and Streamlit that sorts more than 1,500 stocks into five lists: growth, value, steady compounders, sharp drops and moonshots</p>
                <p>{'•'}Designed a transparent 0–100 score: every stock passes entry rules, is ranked by percentile on each factor, and shows the reasons it was picked</p>
                <p>{'•'}Added a value-trap guard that cuts the score of cheap-looking stocks when revenue and earnings are both shrinking</p>
                <p>{'•'}Made the scoring interactive: moving a factor weight re-ranks the list, and looking up any ticker shows which rules it passes or fails and why</p>
                <p>{'•'}Logged every set of top picks and compared them with the S&amp;P 500, misses included, backed by 71 automated tests. Educational only, not financial advice</p>
                <p>
                  <a className="modalLink" href="https://github.com/DonnyWu/StockSeeker" target="_blank" rel="noreferrer">View the code on GitHub</a>
                </p>
              </InfoModal>
              <div className="opacity-0 group-hover:opacity-100 focus-within:opacity-100 flex flex-col items-center">
                <span className="text-2xl font-bold text-white tracking-wider text-center">
                  StockSeeker
                </span>
                <div>
                  <button onClick={() => setOpenModal1(true)} className="text-center rounded-lg px-4 py-3 m-2 bg-white text-gray-700 font-bold text-lg content-center">Description</button>
                </div>
              </div>
            </div>
          </div>

          <div className="shadow-lg shadow-[#040c16] group container rounded-md flex justify-center items-center mx-auto content-div bg-white/5">
            <div>
              <InfoModal
                open={openModal2}
                onClose={() => setOpenModal2(false)}
                title="Coming Soon"
                caption="Coming Soon"
              >
                <p>{'•'}Coming Soon</p>
              </InfoModal>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-bold text-white tracking-wider text-center">
                  Coming Soon
                </span>
                <div className="opacity-0 group-hover:opacity-100">
                  <button onClick={() => setOpenModal2(true)} className="text-center rounded-lg px-4 py-3 m-2 bg-white text-gray-700 font-bold text-lg content-center">Description</button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Project;
