import {createClient} from '@supabase/supabase-js';

const SUPABASE_URL = "https://lmewjhiylflkxyrafakz.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxtZXdqaGl5bGZsa3h5cmFmYWt6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQxNTQ0MzIsImV4cCI6MjA1OTczMDQzMn0.hEhYm9CMloDkoY_8p18BS_xNkZL-7YA-fVIEYfqxlLk";

const supabase = createClient(SUPABASE_URL,SUPABASE_KEY);
export default supabase;