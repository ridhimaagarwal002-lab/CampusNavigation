// Replace these with your actual Supabase project URL and Anon Key
const supabaseUrl = 'https://msopklptzihooutblywu.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1zb3BrbHB0emlob291dGJseXd1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNzQyODAsImV4cCI6MjA5Mzg1MDI4MH0.gGSEVnkGIlB9-I5Z1wlXDGN1Enm62yfujKkSdJGko3o';
// Initialize the Supabase client
window.supabaseClient = window.supabase.createClient(supabaseUrl, supabaseAnonKey);
