import React, { useState } from "react";
import "./Search.css";
import { Mic } from "@mui/icons-material";
import SearchIcon from "@mui/icons-material/Search";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useStateValue } from "../StateProvider";
import { actionTypes } from "../reducer";

function Search({hideButtons = false}) {
  const [, dispatch] = useStateValue();
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const Search = (e) => {
    e.preventDefault();
    console.log('you hit the search button >>',input)
    dispatch({
     type: actionTypes.SET_SEARCH_TERM,
     term: input  
    })

    navigate("/search");
  };

  return (
    <form className="Search">
      <div className="Search_input">
        <SearchIcon className="Search_inputIcon" />
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Search Google or type a URL" />
        <Mic />
      </div>
      {!hideButtons ? (
      <div className="Search_buttons">
        <Button type="submit" onClick={Search} variant="outlined">
          GOOGLE SEARCH
        </Button>
        <Button variant="outlined">I'M FEELING LUCKY</Button>
      </div>
      ):  (
      <div className="Search_buttons">
        <Button className="Search_buttonsHidden" type="submit" onClick={Search} variant="outlined">
          GOOGLE SEARCH
        </Button>
        <Button className="Search_buttonsHidden" variant="outlined">I'M FEELING LUCKY</Button>
      </div>
      )}
    </form>
  );
}

export default Search;
