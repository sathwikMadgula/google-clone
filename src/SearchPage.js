import React from "react";
import "./SearchPage.css";
import { useStateValue } from "./StateProvider";
import useGoogleSearch from "./useGoogleSearch";
import Response from "./response";
import { Link } from "react-router-dom";
import Search from "./pages/Search";
import SearchIcon from "@mui/icons-material/Search";
import {
  Description,
  Image,
  LocalOffer,
  MoreVert,
  Room,
} from "@mui/icons-material";

function SearchPage() {
  const [{ term }] = useStateValue();
  const { data } = useGoogleSearch(term)
  // const data = Response;

  console.log(data);

  return (
    <div className="SearchPage">
      <div className="SearchPage_header">
        <Link to="/">
          <img
            className="SearchPage_logo"
            src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
            alt=""
          />
        </Link>
        <div className="SearchPage_headerBody">
          <Search hideButtons />
          <div className="SearchPage_options">
            <div className="SearchPage_optionsLeft">
              <div className="SearchPage_options">
                <SearchIcon />
                <Link to="/all">ALL</Link>
              </div>
              <div className="SearchPage_options">
                <Description />
                <Link to="/news">News</Link>
              </div>
              <div className="SearchPage_options">
                <Image />
                <Link to="/images">Images</Link>
              </div>
              <div className="SearchPage_options">
                <LocalOffer />
                <Link to="/shopping">Shopping</Link>
              </div>
              <div className="SearchPage_options">
                <Room />
                <Link to="/maps">Maps</Link>
              </div>
              <div className="SearchPage_options">
                <MoreVert />
                <Link to="/more">More</Link>
              </div>
            </div>
            <div className="SearchPage_optionsRight">
              <div className="SearchPage_options">
                <Link to="/settings">Settings</Link>
              </div>
              <div className="SearchPage_options">
                <Link to="/tools">Tools</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {term && (
        <div className="SearchPage_results">
          <p className="SearchPage_resultsCount">
            About {data?.searchInformation.formattedTotalResults} results (
            {data?.searchInformation.formattedSearchTime}) for {term}
          </p>

          {data?.items.map((item) => (
            <div className="SearchPage_results">
              <a href={item.link}>
                {item.pagemap?.cse_image?.length > 0 &&
                  item.pagemap?.cse_image[0]?.src && (
                    <img
                      className="SearchPage_resultsImage"
                      src={item.pagemap?.cse_image[0]?.src}
                    />
                  )}
                {item.displayLink}
              </a>
              <a className="SearchPage_resultsTitle" href={item.link}>
                <h2>{item.title}</h2>
              </a>
              <p className="SearchPage_resultsSnippet">{item.snippet}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchPage;
