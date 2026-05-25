const API_URL = "https://kinopoiskapiunofficial.tech/api/v2.2/films";

const fetchApi = {
  getById: (id) => {
    return fetch(`https://kinopoiskapiunofficial.tech/api/v2.2/films/${id}`, {
      method: "GET",
      headers: {
        "X-API-KEY": "4d0194e0-e200-430a-ad2f-236af05879b3",
        // "X-API-KEY": "a10a9dec-234c-464a-9470-bc1f5ea25474",
        "Content-Type": "application/json",
      },
    });
  },
  getDataById: (id) => {
    return fetch(
      `https://kinopoiskapiunofficial.tech/api/v1/staff?filmId=${id}`,
      {
        method: "GET",
        headers: {
          "X-API-KEY": "4d0194e0-e200-430a-ad2f-236af05879b3",
          // "X-API-KEY": "a10a9dec-234c-464a-9470-bc1f5ea25474",
          "Content-Type": "application/json",
        },
      },
    );
  },
  getSimilarsById: (id) => {
    return fetch(
      `https://kinopoiskapiunofficial.tech/api/v2.2/films/${id}/similars`,
      {
        method: "GET",
        headers: {
          "X-API-KEY": "4d0194e0-e200-430a-ad2f-236af05879b3",
          // "X-API-KEY": "a10a9dec-234c-464a-9470-bc1f5ea25474",
          "Content-Type": "application/json", 
        },
      },
    );
  },
  getPremier: (currentMonth) => {
    return fetch(
      `https://kinopoiskapiunofficial.tech/api/v2.2/films/premieres?year=2025&month=${currentMonth}`,
      {
        method: "GET",
        headers: {
          "X-API-KEY": "4d0194e0-e200-430a-ad2f-236af05879b3",
          // "X-API-KEY": "a10a9dec-234c-464a-9470-bc1f5ea25474",
          "Content-type": "application/json",
        },
      },
    );
  },
  getByCollections: () => {
    return fetch(`${API_URL}/collections`, {
      method: "GET",
      headers: {
        "X-API-KEY": "4d0194e0-e200-430a-ad2f-236af05879b3",
        // "X-API-KEY": "a10a9dec-234c-464a-9470-bc1f5ea25474",
        "Content-type": "application/json",
      },
    });
  },

  getByQuery: (keyword) => {
    return fetch(
      `https://kinopoiskapiunofficial.tech/api/v2.1/films/search-by-keyword?keyword=${keyword}`,
      {
        method: "GET",
        headers: {
          "X-API-KEY": "4d0194e0-e200-430a-ad2f-236af05879b3",
          // "X-API-KEY": "a10a9dec-234c-464a-9470-bc1f5ea25474",
          "Content-Type": "application/json",
        },
      },
    );
  },
};

export default fetchApi;
