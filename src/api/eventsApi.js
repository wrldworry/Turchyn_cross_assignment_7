import { API } from '../constants/api';
import { formatEventDate } from '../utils/dateFormatter';

const EVENT_CITIES = ['Kyiv', 'Lviv', 'Odesa', 'Dnipro', 'Warsaw'];
const EVENT_PRICES = ['$25', '$30', '$35', '$45', '$55'];
const EVENT_CATEGORIES = ['Music', 'Technology', 'Sport', 'Community'];

const createImageUrl = (id) => `https://picsum.photos/id/${(id % 80) + 20}/900/600`;

async function requestJson(endpoint) {
  const response = await fetch(`${API.BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

// JSONPlaceholder returns posts, and this app adapts them to an event shape.
// This keeps the design from previous assignments while still showing real API data.
export const normalizePostToEvent = (post) => ({
  id: String(post.id),
  apiId: post.id,
  title: capitalize(post.title),
  description: capitalize(post.body),
  city: EVENT_CITIES[post.userId % EVENT_CITIES.length],
  price: EVENT_PRICES[post.id % EVENT_PRICES.length],
  rating: (4 + (post.id % 10) / 10).toFixed(1),
  category: EVENT_CATEGORIES[post.userId % EVENT_CATEGORIES.length],
  imageUrl: createImageUrl(post.id),
  dateLabel: formatEventDate(post.id),
});

export const normalizeUserToFriend = (user) => ({
  id: String(user.id),
  name: user.name,
  username: `@${user.username.toLowerCase()}`,
  city: user.address?.city || 'Unknown city',
  company: user.company?.name || 'Event community',
  email: user.email,
  avatarUrl: `https://i.pravatar.cc/160?img=${user.id + 10}`,
});

export async function fetchEvents() {
  const posts = await requestJson(API.POSTS);
  return posts.slice(0, 30).map(normalizePostToEvent);
}

export async function fetchEventById(eventId) {
  if (!eventId) {
    throw new Error('Event id is missing');
  }

  const post = await requestJson(`${API.POSTS}/${eventId}`);
  return normalizePostToEvent(post);
}

export async function fetchFriends() {
  const users = await requestJson(API.USERS);
  return users.map(normalizeUserToFriend);
}

function capitalize(text = '') {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
