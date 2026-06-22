import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gawzbfnamygrdguztfap.supabase.co';
const supabaseAnonKey = 'sb_publishable_ofRlFJ6H7x5Ml-kprbG7MQ_IOR8LlR3';

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);