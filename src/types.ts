/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'rice' | 'soups' | 'grilled' | 'sides';
  image: string;
  isPopular?: boolean;
  isHealthy?: boolean;
}

export interface Review {
  id: string;
  name: string;
  reviewsCount: number;
  rating: number;
  text: string;
  date: string;
  isVerified: boolean;
}

export interface Inquiry {
  name: string;
  phone: string;
  message: string;
  timestamp: string;
}
