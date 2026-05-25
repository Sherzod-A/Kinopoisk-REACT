import { useContext } from "react";
import searchContext from "../useContext/searchContext";

export const RouterLink = (props) => {
  const { setIsSearchMovie } = useContext(searchContext);
  const { src, alt, className, to } = props;

  const handleClick = (e) => {
    e.preventDefault();
    setIsSearchMovie(false);

    window.history.pushState({}, "", to);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <a href={to} onClick={handleClick}>
      <img src={src} alt={alt} className={className} />
    </a>
  );
};
