const ANILIST = "https://graphql.anilist.co";

const MEDIA_FIELDS = `
  id
  title { romaji english native }
  coverImage { large extraLarge }
  bannerImage
  description
  episodes
  chapters
  status
  averageScore
  genres
  format
  season
  seasonYear
  trailer { id site }
  nextAiringEpisode { episode airingAt }
  studios(isMain: true) { nodes { name } }
  characters(sort: ROLE, perPage: 12) {
    nodes {
      name { full }
      image { medium }
    }
  }
`;

async function query(gql: string, variables: Record<string, unknown>) {
  const res = await fetch(ANILIST, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: gql, variables }),
  });
  return res.json();
}

export async function getTrending(perPage = 20) {
  const data = await query(
    `query ($perPage: Int) {
      Page(perPage: $perPage) {
        media(sort: TRENDING_DESC, type: ANIME, isAdult: false) { ${MEDIA_FIELDS} }
      }
    }`,
    { perPage }
  );
  return (data?.data?.Page?.media || []).map(mapMedia);
}

export async function getPopular(perPage = 20) {
  const data = await query(
    `query ($perPage: Int) {
      Page(perPage: $perPage) {
        media(sort: POPULARITY_DESC, type: ANIME, isAdult: false) { ${MEDIA_FIELDS} }
      }
    }`,
    { perPage }
  );
  return (data?.data?.Page?.media || []).map(mapMedia);
}

export async function searchAnime(q: string, perPage = 20) {
  const data = await query(
    `query ($q: String, $perPage: Int) {
      Page(perPage: $perPage) {
        media(search: $q, type: ANIME, isAdult: false, sort: SEARCH_MATCH) { ${MEDIA_FIELDS} }
      }
    }`,
    { q, perPage }
  );
  return (data?.data?.Page?.media || []).map(mapMedia);
}

export async function getAnimeById(id: number) {
  const data = await query(
    `query ($id: Int) {
      Media(id: $id, type: ANIME) { ${MEDIA_FIELDS} }
    }`,
    { id }
  );
  return data?.data?.Media ? mapMedia(data.data.Media) : null;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapMedia(m: any) {
  return {
    id: String(m.id),
    title: m.title,
    image: m.coverImage?.extraLarge || m.coverImage?.large,
    cover: m.bannerImage,
    description: m.description,
    totalEpisodes: m.episodes,
    status: m.status === "RELEASING" ? "Ongoing" : m.status === "FINISHED" ? "Completed" : m.status,
    rating: m.averageScore,
    genres: m.genres,
    format: m.format,
    season: m.season,
    seasonYear: m.seasonYear,
    trailer: m.trailer,
    studios: m.studios?.nodes?.map((s: { name: string }) => s.name),
    characters: m.characters?.nodes?.map((c: { name: { full: string }; image: { medium: string } }) => ({
      name: { full: c.name.full },
      image: c.image?.medium,
    })),
  };
}
