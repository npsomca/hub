// supabase-config.js
const SUPABASE_URL = 'https://fhgtqbgmxwbtmrhqtccc.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_8s1KVw9S7bKhOcNrGp-6xg__gPzUR-I';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Đường dẫn thực tế của từng phân hệ (cập nhật khi gắn domain riêng)
const MODULE_URLS = {
  arsmart: 'https://arsmart-money.vercel.app',
  apsmart: 'https://apsmart.vercel.app',
  customersmart: 'https://customersmart.vercel.app',
  inventorysmart: 'https://inventorysmart.vercel.app',
  rebatesmart: 'https://rebatesmart.vercel.app',
  legalsmart: 'https://legalsmart.vercel.app',
  garasmart: 'https://garasmart.vercel.app'
};
