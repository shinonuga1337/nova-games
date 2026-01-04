const API_KEY = 'AIzaSyDH5ob5DYDyQQpLi1QGUUWJoDB4h3C26HQ';

export const getYoutubeId = async (title) => {
  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(title + " official game trailer")}&type=video&maxResults=1&key=${API_KEY}`
    );
    const data = await response.json();
    return data.items?.[0]?.id?.videoId || null;
  } catch (error) {
    console.error("YouTube Error:", error);
    return null;
  }
};