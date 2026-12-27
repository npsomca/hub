// supabase-config.js
const SUPABASE_URL = 'https://fhgtqbgmxwbtmrhqtccc.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_8s1KVw9S7bKhOcNrGp-6xg__gPzUR-I';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Đường dẫn thực tế của từng phân hệ (cập nhật khi gắn domain riêng)
const MODULE_URLS = {
  arsmart: 'https://ar.financesmart-money.com',
  apsmart: 'https://ap.financesmart-money.com',
  customersmart: 'https://customer.financesmart-money.com',
  inventorysmart: 'https://inventory.financesmart-money.com',
  rebatesmart: 'https://rebate.financesmart-money.com',
  legalsmart: 'https://legal.financesmart-money.com',
  garasmart: 'https://gara.financesmart-money.com'
};
