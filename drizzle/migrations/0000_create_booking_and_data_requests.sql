CREATE TABLE public.booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  lang text NOT NULL DEFAULT 'ru',
  consent_text text NOT NULL,
  consent_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.booking_requests TO service_role;
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX booking_requests_created_at_idx ON public.booking_requests (created_at DESC);

CREATE TABLE public.data_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  request_type text NOT NULL,
  contact text NOT NULL,
  comment text NOT NULL DEFAULT '',
  lang text NOT NULL DEFAULT 'ru'
);
GRANT ALL ON public.data_requests TO service_role;
ALTER TABLE public.data_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX data_requests_created_at_idx ON public.data_requests (created_at DESC);