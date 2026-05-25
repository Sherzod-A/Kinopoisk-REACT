import { useEffect, useState } from "react";

const useRoute = () => {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleClick = () => {
      setPath(window.location.pathname);
    };

    window.addEventListener("popstate", handleClick);

    return () => {
      window.addEventListener("popstate", handleClick);
    };
  }, []);
  return path;
};

export const Router = (props) => {
  const { router } = props;
  const path = useRoute();

  if (path.startsWith("/movie/")) {
    const id = path.replace("/movie/", "");
    const TaskPage = router["/movie/:id"];


    console.log(id);
    console.log(path);

    return <TaskPage id={id} />;
  }

  const Page = router[path] ?? router["*"];
  return <Page />;
};
