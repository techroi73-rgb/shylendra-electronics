--
-- PostgreSQL database dump
--

\restrict lX1RqFp4CZ8CUNfpJ3VNSf4EVvzCMZfYIrsAKQuBJDPKtf6T2SalErXKgODB1YU

-- Dumped from database version 16.15
-- Dumped by pg_dump version 16.15

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: -
--

-- *not* creating schema, since initdb creates it


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: admin_users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.admin_users (
    id integer NOT NULL,
    username character varying(100) NOT NULL,
    password_hash character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    role character varying(50) DEFAULT 'admin'::character varying,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: admin_users_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.admin_users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: admin_users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.admin_users_id_seq OWNED BY public.admin_users.id;


--
-- Name: brands; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.brands (
    id character varying(255) NOT NULL,
    slug character varying(255),
    name character varying(255) NOT NULL,
    logo text,
    country character varying(100) DEFAULT ''::character varying,
    description text,
    website character varying(255),
    featured boolean DEFAULT true,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: contact_inquiries; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.contact_inquiries (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    phone character varying(50),
    company character varying(255),
    service_or_product character varying(255),
    message text NOT NULL,
    status character varying(50) DEFAULT 'new'::character varying,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: contact_inquiries_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.contact_inquiries_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: contact_inquiries_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.contact_inquiries_id_seq OWNED BY public.contact_inquiries.id;


--
-- Name: industries; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.industries (
    id character varying(255) NOT NULL,
    slug character varying(255),
    name character varying(255) NOT NULL,
    tagline character varying(500) DEFAULT ''::character varying,
    description text DEFAULT ''::text,
    banner_image text DEFAULT ''::text,
    icon_name character varying(100) DEFAULT 'Zap'::character varying,
    applications text[] DEFAULT '{}'::text[],
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: job_applications; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.job_applications (
    id integer NOT NULL,
    job_id character varying(255),
    job_title character varying(255),
    applicant_name character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    phone character varying(50) NOT NULL,
    resume_file_id character varying(255),
    resume_url text,
    message text,
    status character varying(50) DEFAULT 'submitted'::character varying,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: job_applications_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.job_applications_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: job_applications_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.job_applications_id_seq OWNED BY public.job_applications.id;


--
-- Name: job_openings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.job_openings (
    id character varying(255) NOT NULL,
    title character varying(255) NOT NULL,
    department character varying(255) NOT NULL,
    location character varying(255) NOT NULL,
    type character varying(100) NOT NULL,
    description text NOT NULL,
    requirements text[] DEFAULT '{}'::text[],
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: products; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.products (
    id character varying(255) NOT NULL,
    slug character varying(255) NOT NULL,
    name character varying(255) NOT NULL,
    category character varying(255) NOT NULL,
    brand character varying(255) DEFAULT ''::character varying,
    image text,
    gallery text[] DEFAULT '{}'::text[],
    description text NOT NULL,
    overview text,
    features text[] DEFAULT '{}'::text[],
    specs jsonb DEFAULT '[]'::jsonb,
    applications text[] DEFAULT '{}'::text[],
    industries text[] DEFAULT '{}'::text[],
    downloads jsonb DEFAULT '[]'::jsonb,
    featured boolean DEFAULT false,
    power_sector_category character varying(100),
    railway_category character varying(100),
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: projects; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.projects (
    id character varying(255) NOT NULL,
    slug character varying(255) NOT NULL,
    title character varying(255) NOT NULL,
    industry character varying(255) NOT NULL,
    service_type character varying(255),
    product_category character varying(255),
    client_type character varying(255),
    image text,
    challenge text NOT NULL,
    solution text NOT NULL,
    result text NOT NULL,
    products_used text[] DEFAULT '{}'::text[],
    services_provided text[] DEFAULT '{}'::text[],
    results_achieved text[] DEFAULT '{}'::text[],
    gallery text[] DEFAULT '{}'::text[],
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: services; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.services (
    id character varying(255) NOT NULL,
    slug character varying(255) NOT NULL,
    route character varying(255) NOT NULL,
    title character varying(255) NOT NULL,
    short_desc text NOT NULL,
    overview text NOT NULL,
    image text,
    provides text[] DEFAULT '{}'::text[],
    benefits text[] DEFAULT '{}'::text[],
    process jsonb DEFAULT '[]'::jsonb,
    industries text[] DEFAULT '{}'::text[],
    product_categories text[] DEFAULT '{}'::text[],
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: site_settings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.site_settings (
    key character varying(100) NOT NULL,
    value text NOT NULL,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: admin_users id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.admin_users ALTER COLUMN id SET DEFAULT nextval('public.admin_users_id_seq'::regclass);


--
-- Name: contact_inquiries id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contact_inquiries ALTER COLUMN id SET DEFAULT nextval('public.contact_inquiries_id_seq'::regclass);


--
-- Name: job_applications id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job_applications ALTER COLUMN id SET DEFAULT nextval('public.job_applications_id_seq'::regclass);


--
-- Data for Name: admin_users; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.admin_users (id, username, password_hash, email, role, created_at) FROM stdin;
1	shylendraelectronics@gmail.com	$2b$10$pb3JHqJHNEUy1g8SE2jDju3K7luMkQszjmuO97.A9ECfLtQIrKgzW	shylendraelectronics@gmail.com	admin	2026-09-17 17:04:33.996234+05:30
\.


--
-- Data for Name: brands; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.brands (id, slug, name, logo, country, description, website, featured, created_at, updated_at) FROM stdin;
chauvin-arnoux	chauvin-arnoux	Chauvin Arnoux	/assets/brands/chauvin-arnoux-new.png	France	Designs, manufactures and commercializes a broad offering of portable and laboratory measuring instruments for the electrical and electronics sectors and for measuring physical quantities.	https://www.chauvin-arnoux.com	t	2026-09-17 17:42:54.110673+05:30	2026-09-17 17:42:54.110673+05:30
doble	doble	Doble	/assets/brands/doble.svg	USA	The world's most trusted brand in electrical diagnostics - equipping power system operators with the tools, knowledge and insights to meet tomorrow's demands.	https://www.doble.com	t	2026-09-17 17:42:54.110673+05:30	2026-09-17 17:42:54.110673+05:30
tietzsch	tietzsch	Tietzsch	/assets/brands/tietzsch-logo.png	Germany	Voltage testers and testing devices - trust in safety, 60+ years of experience and quality, including Ex-proof devices.	https://www.tietzsch.de	t	2026-09-17 17:42:54.110673+05:30	2026-09-17 17:42:54.110673+05:30
\.


--
-- Data for Name: contact_inquiries; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.contact_inquiries (id, name, email, phone, company, service_or_product, message, status, created_at) FROM stdin;
1	Roi projects	roiprojects213@gmail.com	09900988907	ss	Capacitance and Tan Delta testing kit	I am interested in acquiring a quotation, price details, and technical specifications for: Capacitance and Tan Delta testing kit.	new	2026-09-17 17:46:32.337929+05:30
\.


--
-- Data for Name: industries; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.industries (id, slug, name, tagline, description, banner_image, icon_name, applications, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: job_applications; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.job_applications (id, job_id, job_title, applicant_name, email, phone, resume_file_id, resume_url, message, status, created_at) FROM stdin;
\.


--
-- Data for Name: job_openings; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.job_openings (id, title, department, location, type, description, requirements, created_at) FROM stdin;
\.


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.products (id, slug, name, category, brand, image, gallery, description, overview, features, specs, applications, industries, downloads, featured, power_sector_category, railway_category, created_at, updated_at) FROM stdin;
3rd-rail-voltage-detector-vde	3rd-rail-voltage-detector-vde	3rd Rail Voltage Detector (VDE)	Railway Testing Equipment	Tietzsch	/assets/product-3rd-rail-vde.png	{}	Nominal voltage range: 1100V AC / 1500V DC with automatic voltage detection, surge voltage strength >18KV, LED indication with colour-coded indication, and magnet for secure contact.		{"Nominal voltage range of 1100V AC / 1500V DC with automatic voltage detection.","Surge voltage strength of >18KV","LED indication colour coded. Magnet for secure contact"}	[{"label": "Nominal Voltage Range", "value": "1100V AC / 1500V DC"}, {"label": "Voltage Detection", "value": "Automatic voltage detection"}, {"label": "Surge Voltage Strength", "value": "> 18 kV"}, {"label": "Visual Indication", "value": "LED indication with colour-coded indication"}, {"label": "Contact Attachment", "value": "Magnet for secure contact"}, {"label": "Industry / Application", "value": "Railway / Metro Railway / Third Rail voltage detection"}]	{"Metro Railway / Third Rail voltage detection","Trackside and depot electrical safety checks","Safe line clearance verification before track maintenance"}	{"Railways & Metro"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	t	\N	metro-railways	2026-09-17 17:33:31.559779+05:30	2026-09-17 17:33:31.559779+05:30
multisafe-voltage-detector	multisafe-voltage-detector	Multisafe Voltage Detector	Voltage Detector & Safety Tools	Tietzsch	/assets/product-multisafe-vd.png	{}	Nominal voltage range: 50V–36kV AC/DC with automatic voltage detection, surge voltage strength >500kV, LED indication, and buzzer function available.		{"Nominal voltage range of 50V-36kV AC / DC with automatic voltage detection.","Surge voltage strength of >500kV","LED indication and buzzer function available."}	[{"label": "Nominal Voltage Range", "value": "50V–36kV AC/DC"}, {"label": "Voltage Detection", "value": "Automatic voltage detection"}, {"label": "Surge Voltage Strength", "value": "> 500 kV"}, {"label": "Visual Indication", "value": "LED indication"}, {"label": "Acoustic Alert", "value": "Buzzer function available"}, {"label": "Industry / Application", "value": "Railway / Railway electrical safety and voltage detection"}]	{"Railway electrical safety and voltage detection","Overhead traction line clearance in metro and railway corridors","Switchgear and transformer substation safety audits"}	{"Railways & Metro"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	t	\N	metro-railways	2026-09-17 17:33:31.566371+05:30	2026-09-17 17:33:31.566371+05:30
relay-testing-rdso-specification	relay-testing-rdso-specification	Relay Testing as per RDSO Specification	Relay Testing Equipment	Doble	/assets/product-relay-rdso.png	{}	Two current outputs with high power at 15 Hz, maximum current output: 250 A, maximum AC voltage output: 250 V, and maximum DC voltage output: 300 V.		{"Two current outputs and high power at 15 Hz","Max current output: 250 A","Max AC voltage output: 250 V and DC voltage of 300V"}	[{"label": "Specification", "value": "RDSO Compliant"}, {"label": "Current Outputs", "value": "Two current outputs (high power at 15 Hz)"}, {"label": "Max Current Output", "value": "250 A"}, {"label": "Max AC Voltage Output", "value": "250 V"}, {"label": "Max DC Voltage Output", "value": "300 V"}, {"label": "Industry / Application", "value": "Railway / Railway relay testing according to RDSO specifications"}]	{"Railway relay testing according to RDSO specifications","Indian Railways signaling and interlocking relay testing","Traction substation protection system maintenance"}	{"Railways & Metro"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	t	\N	railway-application	2026-09-17 17:33:31.567624+05:30	2026-09-17 17:33:31.567624+05:30
insulation-resistance-tester	insulation-resistance-tester	Insulation Resistance Tester	Insulation Resistance Tester	Chauvin Arnoux	/assets/product-ir-tester-5kv.png	{}	Measurement range: 10 kΩ to 10 TΩ, test voltages: 40–5100 V, step voltage function suitable for testing old motors/generators, DAR, PI and DD quality ratios calculated automatically, resistance can be calculated at reference temperature.		{"Measurement range: 10 kΩ to 10 TΩ & test voltages 40-5100V","Step voltage function suitable for testing old motor/generators","DAR, PI and DD quality ratios calculated automatically.","Calculate resistance at reference temperature"}	[{"label": "Measurement Range", "value": "10 kΩ to 10 TΩ"}, {"label": "Test Voltages", "value": "40–5100 V"}, {"label": "Step Voltage Function", "value": "Suitable for testing old motors/generators"}, {"label": "Diagnostic Quality Ratios", "value": "DAR, PI and DD calculated automatically"}, {"label": "Temperature Calculation", "value": "Resistance can be calculated at reference temperature"}, {"label": "Industry / Application", "value": "Railway / Insulation testing of railway electrical equipment, motors and generators"}]	{"Insulation testing of railway electrical equipment, motors and generators","Signaling cable health and traction feeder line insulation testing","Overhead OHE mast and insulator resistance diagnostics"}	{"Railways & Metro"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	t	\N	railway-application	2026-09-17 17:33:31.568909+05:30	2026-09-17 17:33:31.568909+05:30
pr-is-multimeter	intrinsically-safe-trms-digital-multimeter	Intrinsically Safe TRMS Digital Multimeter	Digital Multimeter / Industrial Testing Instrument	Chauvin Arnoux	/assets/product-pr-is-multimeter.png	{}	ATEX/IEC Ex certified TRMS digital multimeter engineered specifically for hazardous, volatile and explosive petroleum and chemical atmospheres.		{"Certified ATEX/IEC Ex IIC (gas) 0, 1, 2, IIIC (dust) 20, 21, 22 and Mines M1","TRMS AC+DC acquisition","1µV resolution for voltage and 0.01 µA resolution for current","Large 5.7'' backlit digital screen","MTX 3297Ex for use in : Oil, Chemical, Pharmaceuticals, Mining industry etc."}	[{"label": "ATEX Zone", "value": "Zone 0, 1, 2 (Gas Group IIC)"}, {"label": "Measurement", "value": "True-RMS AC/DC Voltage & Current"}, {"label": "Safety Rating", "value": "CAT IV 600 V / CAT III 1000 V"}, {"label": "Bandwidth", "value": "20 kHz TRMS"}, {"label": "Protection", "value": "IP67 explosion-proof casing"}]	{"Petroleum refineries and petrochemical processing units","LPG / CNG gas bottling and distribution facilities","Offshore drilling rigs and fuel storage terminals"}	{"Petroleum & Refinery","Safety & Audits"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.583382+05:30	2026-09-17 17:33:31.583382+05:30
micro-ohm-meter	micro-ohm-meter	Micro Ohm Meter	Micro-Ohmmeter	Doble	/assets/product-micro-ohm-meter.png	{}	Measurement range: 2 mΩ to 20 kΩ, 4.3-inch colour TFT display, backlit display, measurement accuracy: 0.03%, resolution: 0.1 µΩ on the 2 mΩ range, mains + battery operated, built-in thermal paper printer.		{"Measurement ranges from 2mΩ to 20kΩ","4.3\\" colour TFT display w/ backlit","Best Measurement Accuracy of 0.03 %","Resolution 0.1 µΩ on 2 mΩ range.","Mains cum Battery operated. Inbuilt thermal paper printer"}	[{"label": "Measurement Range", "value": "2 mΩ to 20 kΩ"}, {"label": "Display", "value": "4.3-inch colour TFT display (backlit)"}, {"label": "Measurement Accuracy", "value": "0.03%"}, {"label": "Resolution", "value": "0.1 µΩ on the 2 mΩ range"}, {"label": "Power Supply", "value": "Mains + battery operated"}, {"label": "Printer", "value": "Built-in thermal paper printer"}, {"label": "Industry / Application", "value": "Railway / Low-resistance measurement for railway electrical systems and connections"}]	{"Low-resistance measurement for railway electrical systems and connections","Rail joint, fishplate bond and track continuity resistance testing","Overhead OHE contact wire splice resistance checks"}	{"Railways & Metro"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	t	\N	railway-application	2026-09-17 17:33:31.570546+05:30	2026-09-17 17:33:31.570546+05:30
clamp-on-earth-tester	clamp-on-earth-tester	Clamp-on Earth Tester	Earth Testing Equipment	Chauvin Arnoux	/assets/product-clamp-earth-tester.png	{}	Easy measurement of loop impedance in a parallel earth network, loop impedance measurement: 0.01Ω to 1500Ω, current measurement: 0.2mA to 40A.		{"Easy to measure loop impedance in a parallel earth network","Measurement of loop impedances from 0.01Ω to 1500Ω","Current measurements from 0.2mA to 40A"}	[{"label": "Loop Impedance Measurement", "value": "0.01 Ω to 1500 Ω"}, {"label": "Current Measurement", "value": "0.2 mA to 40 A True-RMS"}, {"label": "Network Type", "value": "Parallel earth network"}, {"label": "Testing Method", "value": "Easy measurement without disconnecting earth electrodes"}, {"label": "Industry / Application", "value": "Railway / Railway earthing and earth-loop testing"}]	{"Railway earthing and earth-loop testing","Railway signaling mast and track grounding verification","OHE structure grounding resistance monitoring"}	{"Railways & Metro"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	t	\N	railway-application	2026-09-17 17:33:31.572861+05:30	2026-09-17 17:33:31.572861+05:30
tietzsch	tietzsch	Tietzsch	Voltage Detector & Safety Tools	Tietzsch	/assets/product-tietzsch.png	{}	Suitable for quickly and reliably determining voltage between overhead line and rail in railway systems, also suitable for voltage measurement in switchgears, surge voltage strength: >200 kV, surge protection provided by moulded protective resistors, voltage level and frequency displayed on the large display.		{"It is particularly suitable for quickly and reliably determining the voltages between the overhead line and the rail of railway systems and voltages in switchgears","Surge voltage strength > 200 kV due to moulded protective resistors","The voltage level and frequency are displayed on the large display"}	[{"label": "Primary Application", "value": "Voltage between overhead line and rail in railway systems"}, {"label": "Switchgear Application", "value": "Also suitable for voltage measurement in switchgears"}, {"label": "Surge Voltage Strength", "value": "> 200 kV"}, {"label": "Surge Protection", "value": "Provided by moulded protective resistors"}, {"label": "Display Readings", "value": "Voltage level and frequency displayed on the large display"}, {"label": "Industry / Application", "value": "Railway / Railway overhead-line and rail voltage detection, including switchgear applications"}]	{"Railway overhead-line and rail voltage detection, including switchgear applications","Mainline railway overhead traction line clearance","Depot overhead conductor rail maintenance"}	{"Railways & Metro"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	t	\N	railway-application	2026-09-17 17:33:31.57435+05:30	2026-09-17 17:33:31.57435+05:30
lab-dso	digital-storage-oscilloscope	Digital Storage Oscilloscope (DSO)	Oscilloscope	Chauvin Arnoux	/assets/product-lab-dso.png	{}	Sampling rate up to 2.5 GS/s in one-shot mode and 100 GS/s in ETS zoom mode, 4 isolated channels, 300 MHz bandwidth, 2,500 real acquisition points, touchscreen with Android-style icons/graphical commands, and customizable channel colours.		{"Sampling rate of 2.5 GS/s in one-shot mode and max. 100 GS/s in ETS zoom mode.","4 Isolated channels with 300Mhz bandwidth","2,500 real acquisition points on screen - Vectors with interpolation","Touch screen – ANDROID-type icons and graphical commands – customizable channel colours"}	[{"label": "Sampling Rate", "value": "2.5 GS/s (One-shot) / 100 GS/s (ETS Zoom Mode)"}, {"label": "Channels", "value": "4 Fully Isolated 600 V CAT III Channels"}, {"label": "Bandwidth", "value": "300 MHz"}, {"label": "Acquisition Memory", "value": "2,500 real acquisition points per channel"}, {"label": "Display & Controls", "value": "Colour Touchscreen with Android-style icons"}, {"label": "Channel Visuals", "value": "Fully customizable channel colours & trace settings"}, {"label": "Safety Rating", "value": "600 V CAT III / 1000 V CAT II"}]	{"Electronics design & development laboratories","Power electronics switching and inverter analysis","University and technical institute electrical test benches"}	{Laboratory,Manufacturing}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.575881+05:30	2026-09-17 17:33:31.575881+05:30
lab-hmc	handheld-multifunction-calibrator	Handheld Multifunction Calibrator	Calibrator	Chauvin Arnoux	/assets/product-lab-hmc.png	{}	Rugged handheld calibrator measuring and simulating DC voltage (50 mV–50 V), DC current (up to 50 mA), frequency, resistance, thermocouples and RTDs with temperature measurement from 0 °C to 1820 °C.		{"DC voltage of 50mV to 50 V and DC current with 50 mA.","Capability to Measure & Simulate DC Voltages, DC Current, Frequency, Resistance, Thermocouples & RTDs","By using thermocouple 0°C to 1820°C temperature can be measure"}	[{"label": "DC Voltage Range", "value": "50 mV to 50 V (Measure & Simulate)"}, {"label": "DC Current Range", "value": "0 to 50 mA (Measure & Simulate)"}, {"label": "Temperature Range", "value": "0 °C to 1820 °C (Sensor dependent)"}, {"label": "Sensors Supported", "value": "14 Thermocouple types + RTDs (Pt100, Pt1000, Cu)"}, {"label": "Additional Signals", "value": "Frequency (10 kHz), Resistance (4000 Ω)"}, {"label": "Functions", "value": "Ramp, step, transmitter power supply (24 V loop)"}]	{"Process control loop calibration (4-20 mA, 0-10 V)","Temperature sensor calibration and QA testing","Field instrumentation and transmitter calibration"}	{Laboratory,Manufacturing}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.577419+05:30	2026-09-17 17:33:31.577419+05:30
lab-hpm	high-precision-multimeter	High Precision Multimeter	Digital Multimeter / Industrial Testing Instrument	Chauvin Arnoux	/assets/product-lab-hpm.png	{}	Top-of-range graphical multimeter featuring 100k-count graphical display, IP67 protection, 70 × 52 mm LCD, 200 kHz bandwidth, 0.02% accuracy, secondary measurements, wrong-input warning, and automatic function recognition.		{"High-performance graphical Multimeter with 100k counts. IP67 protection against water projection and dust, ideal for outdoor conditions","Easy-to-read 70x52 mm LCD screen. Secondary measurements in addition to the main measurement to facilitate analysis.","Top-of-the-range specifications: 100 kcts, 200 kHz bandwidth and 0.02% accuracy","Audible alert when the cables are connected to the wrong inputs and automatic recognition of the function"}	[{"label": "Display", "value": "100,000 counts, 70 × 52 mm backlit graphical LCD"}, {"label": "Basic Accuracy", "value": "0.02% DC voltage accuracy"}, {"label": "Bandwidth", "value": "200 kHz True-RMS AC+DC"}, {"label": "Ingress Protection", "value": "IP67 (Dust tight & water immersion)"}, {"label": "Safety Rating", "value": "CAT IV 600 V / CAT III 1000 V"}, {"label": "Smart Safety", "value": "Wrong-input visual/audible alert + auto function sensing"}]	{"Calibration and standards laboratories","Precision electronics troubleshooting and repair","Industrial benchtop and field verification"}	{Laboratory,Manufacturing}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.578949+05:30	2026-09-17 17:33:31.578949+05:30
oil-bdv-kit	oil-bdv-test-kit	Oil BDV Test Kit	Laboratory Equipment	Doble	/assets/product-oil-bdv-kit.png	{}	Fully automatic microprocessor-controlled 100 kV transformer oil breakdown voltage test set with user-variable rise rate, preprogrammed standards and integrated thermal printer.		{"Fully automatic microprocessor based Oil BDV kit.","Output voltage of 100kV, with user variable voltage rise rate.","Preprogramed international test standards and with customized test sequences.","In built thermal printer facility"}	[{"label": "Output Voltage", "value": "0 to 100 kV AC"}, {"label": "Voltage Rise Rate", "value": "0.5 kV/s to 5 kV/s (user-variable)"}, {"label": "Control Mode", "value": "Fully automatic microprocessor controlled"}, {"label": "Test Standards", "value": "IEC 60156, ASTM D877, ASTM D1816, BS 5874, IS 6792"}, {"label": "Printer", "value": "Built-in thermal printer"}]	{"Transformer dielectric oil testing","Switchgear and circuit-breaker oil condition monitoring","NABL laboratory oil testing and quality verification"}	{Laboratory,"Power Sector"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	t	\N	\N	2026-09-17 17:33:31.580428+05:30	2026-09-17 17:33:31.580428+05:30
lab-dga	dissolved-gas-analyser	Dissolved Gas Analyser (DGA)	Dissolved Gas Analyser	Doble	/assets/product-lab-dga.png	{}	Portable DGA delivering results in approximately 2 minutes with on-screen oil sampling and gas extraction instructions, measurement of nine key gases, step-by-step screen operation, diagnostic tools, and solubility coefficients for common insulating oils.		{"Accurate results in just 2 minutes also with On-screen oil sampling and gas extraction instructions.","Interference-free measurement of all nine gases","Intuitive step-by-step on-screen operation. Built-in diagnostic tools and solubility coefficients for all common insulating oils"}	[{"label": "Analysis Time", "value": "~2 minutes per test"}, {"label": "Gases Detected", "value": "9 Gases: H2, CH4, C2H6, C2H4, C2H2, CO, CO2, O2, N2"}, {"label": "Screen Guidance", "value": "Step-by-step interactive graphical sampling workflow"}, {"label": "Diagnostic Standards", "value": "Duval Triangle, IEC 60599, IEEE C57.104, Rogers Ratios"}, {"label": "Oil Compatibility", "value": "Mineral oil, silicon fluid, natural and synthetic esters"}, {"label": "Portability", "value": "Compact field-deployable lab chassis with internal battery"}]	{"Transformer health assessment and early fault diagnosis","On-site emergency DGA testing for generation/transmission assets","Laboratory testing and oil reclamation verification"}	{Laboratory,"Power Sector"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.581921+05:30	2026-09-17 17:33:31.581921+05:30
pr-pd-test	partial-discharge-test	Partial Discharge Test	Partial Discharge Test Equipment	Doble	/assets/product-pr-pd-test.png	{}	microAQUILA: Ultimate portable solution for PD assessment with online testing at any voltage level while equipment is in service.		{"microAQUILA: Ultimate portable solution for PD assessment","Online Testing at any voltage level while equipment is in service","Innovative software T/F-Map for Partial Discharge recording and advanced analysis","Ultra Wide Band, fast integrated processing capability"}	[{"label": "Model", "value": "microAQUILA"}, {"label": "Operation Mode", "value": "Online testing at any voltage level while equipment is in service"}, {"label": "Analysis Software", "value": "Innovative software T/F-Map for PD recording & advanced analysis"}, {"label": "Bandwidth", "value": "Ultra Wide Band, fast integrated processing capability"}, {"label": "Portability", "value": "Rugged, portable all-in-one carrying case"}]	{"Refinery medium-voltage GIS switchgear PD diagnostics","Critical pump motor and generator cable termination testing","Transformer bushing and cable joint online monitoring"}	{"Petroleum & Refinery",Substations}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.584477+05:30	2026-09-17 17:33:31.584477+05:30
pr-explosion-dmm	explosion-proof-digital-multimeter-ir-tester	Explosion-Proof Digital Multimeter / IR Tester	Digital Multimeter / Industrial Testing Instrument	Chauvin Arnoux	/assets/product-pr-explosion-dmm.png	{}	ATEX-certified dual-function multimeter and insulation resistance tester approved for intrinsically safe circuits up to 1000 V in explosive refinery environments.		{"Intrinsically safe Multimeter for potentially explosive atmosphere with ATEX certified.","approved for intrinsically safe and not intrinsically safe circuits up to 1000 V","extremely resistant to voltage - CAT IV - 1000 V. Intrinsically safe energy pack NiMH battery or Li-battery"}	[{"label": "Certification", "value": "ATEX / IEC Ex certified"}, {"label": "Insulation Test", "value": "50 V, 100 V, 250 V, 500 V, 1000 V up to 2 GΩ"}, {"label": "Multimeter Functions", "value": "Voltage, Current, Resistance, Continuity, Frequency"}, {"label": "Safety Rating", "value": "CAT IV 600 V / CAT III 1000 V"}]	{"Refinery electrical instrumentation maintenance","Hazardous area motor insulation testing","Oil pipeline cathodic protection and sensor audits"}	{"Petroleum & Refinery","Safety & Audits"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.585866+05:30	2026-09-17 17:33:31.585866+05:30
pr-insulation	insulation-tester-intrinsically-safe	Insulation Tester (Intrinsically Safe)	Insulation Resistance Tester	Tietzsch	/assets/product-pr-insulation.png	{}	Intrinsically safe insulation tester covering 1 kΩ to 2 TΩ with test voltages 32 V / 100 V / 500 V, external voltage indication, and dangerous voltage warning LED.		{"Insulation resistance ranges from 1 kΩ to 2 TΩ with intrinsically safe IR tester.","With test voltage of 32,100 and 500V.","indication of external voltage and integrated voltage of capacitances","clear LED indicator for dangerous voltage"}	[{"label": "Measurement Range", "value": "1 kΩ to 2 TΩ"}, {"label": "Test Voltages", "value": "32 V, 100 V, 500 V"}, {"label": "Safety Warning", "value": "Dangerous live-voltage LED and lock-out"}, {"label": "Protection", "value": "IP54 intrinsically safe rating"}]	{"Refinery intrinsic safety barrier verification","Hazardous area field cabling and sensor wiring tests","Petrochemical plant turnaround electrical audits"}	{"Petroleum & Refinery","Safety & Audits"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.586978+05:30	2026-09-17 17:33:31.586978+05:30
pr-clamp	clamp-on-power-meter	Clamp-On Power Meter	Clamp Meter	Chauvin Arnoux	/assets/product-pr-clamp.png	{}	High-performance AC/DC clamp meter with power, energy, harmonic analysis up to 25th order, THD, true inrush, Bluetooth, and PC reporting software.		{"AC and DC measurements. AC and DC voltage up to 1,000 V. Current: 2,000 AAC/ 3,000 ADC","Power and energy measurements. Power values: W/VA/var, PF & DPF","Harmonics up to the 25th order, THD-f & THD-r","TrueInrush current measurement.","Bluetooth interface and PC software. Data recording"}	[{"label": "Voltage Range", "value": "Up to 1000 V AC / DC"}, {"label": "Current Range", "value": "Up to 2000 A AC / 3000 A DC"}, {"label": "Harmonics", "value": "Up to 25th order + THD-F / THD-R"}, {"label": "Jaw Capacity", "value": "60 mm conductor diameter"}, {"label": "Safety Rating", "value": "CAT IV 1000 V"}]	{"Refinery heavy compressor and pump motor load monitoring","Uninterruptible power supply (UPS) and battery bank audits","Hazardous plant harmonic pollution troubleshooting"}	{"Petroleum & Refinery","Plant Maintenance"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.588018+05:30	2026-09-17 17:33:31.588018+05:30
ca1950	thermal-imaging-camera	Thermal Imaging Camera	Thermal Imaging Camera	Chauvin Arnoux	/assets/product-ca1950.png	{}	Professional thermal camera for electrical, mechanical and building thermographic inspection.		{"thermal audits fault detection: thermal bridges, seepage, presence of humidity","electrical maintenance: detection of faulty contacts, unbalance, etc.","mechanical maintenance: detection of wear points, motor overheating, lubrication problems, etc.","display on a wide 2.8-inch screen with automatic brightness adjustment the field of view (38°x28°) is focus-free, which means that the image remains sharp whatever the distance"}	[{"label": "Display", "value": "2.8-inch LCD with automatic brightness"}, {"label": "Field of View", "value": "38° x 28° Focus-Free"}, {"label": "Thermal Sensitivity", "value": "< 0.08 °C at 30 °C (80 mK)"}, {"label": "Temperature Range", "value": "-20 °C to +250 °C"}]	{"Electrical switchgear and MCC panel thermography","Motor, gearbox and bearing overheating diagnostics","Petroleum, chemical and industrial plant maintenance"}	{"Petroleum & Refinery","Plant Maintenance"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	t	\N	\N	2026-09-17 17:33:31.589075+05:30	2026-09-17 17:33:31.589075+05:30
pm-vat	voltage-absence-tester	Voltage Absence Tester	Voltage Detector & Safety Tools	Tietzsch	/assets/product-pm-vat.png	{}	Essential safety tool for electricians to confirm absence of voltage before working on installations up to 1000 V, compliant with IEC 61243-3, CAT IV rating, and stray-voltage detection.		{"Essential tool for electricians to check that no voltage is present before working on any electrical installation connected to the network.","Compliant with IEC 61243-3, it can be used to work on any 1,000 V CAT IV, indoors or outdoors.","The comprehensive Autotest checks the electrical circuits, the power supply, the displays and the condition of the measurement leads.","Stray voltage detection"}	[{"label": "Standard Compliance", "value": "IEC 61243-3 / EN 50110-1"}, {"label": "Voltage Range", "value": "1 V to 1000 V AC / 1500 V DC"}, {"label": "Safety Category", "value": "CAT IV 1000 V"}, {"label": "Autotest Function", "value": "Built-in complete circuit & battery autotest"}, {"label": "Phase Sequence", "value": "2-pole phase rotation indication"}]	{"Industrial electrical lock-out / tag-out (LOTO) safety protocols","Main switchboard and distribution board isolation verification","Plant machinery emergency maintenance"}	{"Plant Maintenance","Safety & Audits"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.590219+05:30	2026-09-17 17:33:31.590219+05:30
pm-clamp	high-current-leakage-clamp-meter	High Current / Leakage Current Clamp Meter	Clamp Meter	Chauvin Arnoux	/assets/product-pm-clamp.png	{}	Two-in-one clamp meter and digital multimeter measuring leakage current from 30 µA up to 2000 A AC / 3000 A DC with 50/60 Hz anti-harmonic filter and true inrush.		{"Current: 30 µA to 100 A AC. 10,000-count backlit display","50/60 Hz anti-harmonic filter","Current: 2,000 A AC/ 3,000 ADC. AC and DC voltage up to 1,000 V.","TrueInrush current measurement. 2 in 1 clamp meter + Digital Multimeter","Data recording"}	[{"label": "Leakage Resolution", "value": "1 µA resolution (30 µA to 100 A AC)"}, {"label": "High Current Range", "value": "Up to 2000 A AC / 3000 A DC"}, {"label": "Voltage Measurement", "value": "Up to 1000 V AC / DC"}, {"label": "Filter", "value": "50/60 Hz anti-harmonic low-pass filter"}, {"label": "Safety Rating", "value": "CAT IV 600 V"}]	{"Locating earth leakage faults and intermittent RCD tripping","Motor feeder current imbalance and leakage monitoring","Plant HVAC and heavy machinery current load auditing"}	{"Plant Maintenance",Manufacturing}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.592015+05:30	2026-09-17 17:33:31.592015+05:30
pm-ir	ir-thermometer	IR Thermometers	IR Thermometer	Chauvin Arnoux	/assets/product-pm-ir.png	{}	Rugged IP65 infrared thermometer with dual-laser sighting for precise non-contact measurements.		{"Wide dynamic range for measurement: -35 °C to +450 °C","Configurable high and low alarms. IP65 ingress protection","Excellent metrological performance","Dual LASER sight for precise targeting of the test area"}	[{"label": "Measurement Range", "value": "-35 °C to +450 °C"}, {"label": "Ingress Protection", "value": "IP65"}, {"label": "Targeting", "value": "Dual LASER sight"}, {"label": "Alarms", "value": "Configurable high and low visual/acoustic alarms"}]	{"Switchboard and MCC thermal hot-spot detection","Motor bearing and gearbox temperature monitoring","HVAC ductwork and industrial piping temperature audits"}	{"Plant Maintenance","Safety & Audits"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.593463+05:30	2026-09-17 17:33:31.593463+05:30
multitester	multitester-machine-electrical-tester	MULTITESTER Machine & Electrical Tester	Machine & Electrical Safety Tester	Chauvin Arnoux	/assets/product-multitester.png	{}	Multifunction electrical safety tester with 2- and 4-wire continuity, insulation, RCD and voltage-drop testing.		{"2-wire/4-wire continuity, 0.1 A, 0.2 A, 10 A; voltage drop ΔU, 25 A.","5 kV Dielectric test, Insulation resistance of 50 GΩ, continuity 25 A.","Testing of RCD types A, AC, B, B+, F and EV.","Customizable automatic test sequence with Automatic printing of Pass/Fail sticker.","1 USB-B port and 2 USB-A ports, Wifi communication, Storage of up to 100,000 tests."}	[{"label": "Continuity Current", "value": "0.1 A, 0.2 A, 10 A, 25 A (2-wire & 4-wire)"}, {"label": "Dielectric Test", "value": "Up to 5 kV AC / DC"}, {"label": "Insulation Resistance", "value": "Up to 50 GΩ"}, {"label": "Voltage Drop", "value": "ΔU measurement at 25 A"}, {"label": "RCD Testing", "value": "Types A, AC, B, B+, F, EV"}]	{"Machinery electrical safety compliance (IEC/EN 60204-1)","Switchboard and control panel routine verification","Industrial manufacturing line end-of-line testing"}	{"Plant Maintenance",Manufacturing,"Safety & Audits"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	t	\N	\N	2026-09-17 17:33:31.59495+05:30	2026-09-17 17:33:31.59495+05:30
pm-it	installation-tester	Installation Tester	Machine & Electrical Safety Tester	Chauvin Arnoux	/assets/product-pm-it.png	{}	Portable multifunctional installation tester covering earth, insulation, continuity and RCD measurements with automated test sequences and Android report generation.		{"Earth measurement by stake and loop methods","Insulation testing. Continuity measurement at 0.2A","RCD testing: current and trip time","Automatic test sequences. ANDROID application for report generation"}	[{"label": "Earth Resistance", "value": "3-wire, 4-wire & 2-clamp loop methods"}, {"label": "Insulation Test", "value": "50 V, 100 V, 250 V, 500 V, 1000 V up to 1000 MΩ"}, {"label": "Continuity", "value": "200 mA test current with automatic polarity reversal"}, {"label": "RCD Types", "value": "Standard, selective, AC, A, F, B, B+, EV RCDs"}, {"label": "Standard Compliance", "value": "IEC/EN 61557 / IS 732"}]	{"Commercial building and industrial plant initial verification","Periodic electrical safety audits and insurance inspections","Solar PV and EVSE charging station electrical compliance"}	{"Plant Maintenance","Safety & Audits",Manufacturing}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	\N	\N	2026-09-17 17:33:31.596521+05:30	2026-09-17 17:33:31.596521+05:30
cb-test-kit	circuit-breaker-test-kit	Circuit Breaker Test Kit	Circuit Breaker Test Equipment	Doble	/assets/product-circuit-breaker-kit.png	{}	One-connection setup for all circuit-breaker timing, motion and contact-resistance tests with 200 A DC dynamic resistance measurement.		{"ONE single connection set up to automatically perform all possible Circuit Breaker tests","Up to 6 static and dynamic contact resistance measurement - 200A DC output each","16 or 24 fully user configurable Main/PIR and auxiliary input contacts","Library of standard test plans are available with the test set"}	[{"label": "Timing Channels", "value": "Up to 24 configurable Main / PIR / Auxiliary contacts"}, {"label": "Dynamic Resistance", "value": "Up to 200 A DC true current generator"}, {"label": "Travel & Motion", "value": "Digital & analog transducer inputs for stroke/velocity"}, {"label": "Coil Currents", "value": "Simultaneous measurement of close/trip coil currents"}, {"label": "Voltage Inputs", "value": "Substation battery monitoring up to 300 V DC"}]	{"Thermal and hydro power plant EHV breaker commissioning","Substation 400 kV / 220 kV circuit-breaker overhaul testing","Preventative maintenance and contact erosion diagnostics"}	{"Power Sector",Substations}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	generating-plant	\N	2026-09-17 17:33:31.59791+05:30	2026-09-17 17:33:31.59791+05:30
tan-delta-kit	capacitance-tan-delta-test-kit	Capacitance and Tan Delta testing kit	Capacitance & Tan Delta Test Kit	Doble	/assets/product-tan-delta-kit.png	{}	Compact, lightweight single-piece fully automatic 12 kV test unit for capacitance and dissipation factor (Tan Delta) testing of transformers, bushings, generators and rotating machines.		{"Compact & lightweight ONE piece fully automatic test unit","Output voltage up to 12 kV with high precision bridge measurement","Variable output frequency: 1 to 500 Hz for high noise rejection","Compensating reactor available for high-capacitance generator/motor testing","Local control with large graphical display and automated test plans"}	[{"label": "Max Test Voltage", "value": "12 kV AC"}, {"label": "Frequency Range", "value": "1 Hz to 500 Hz variable"}, {"label": "Capacitance Range", "value": "1 pF to 5 µF"}, {"label": "Tan Delta Accuracy", "value": "± (0.5% reading + 0.0001)"}, {"label": "Test Modes", "value": "UST, GST, GSTg (Grounded / Ungrounded specimen)"}]	{"Power transformer bushing and winding insulation testing","Generator stator winding dissipation factor measurement","High-voltage cable and CT/PT insulation diagnostic audits"}	{"Power Sector",Substations}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	generating-plant	\N	2026-09-17 17:33:31.599442+05:30	2026-09-17 17:33:31.599442+05:30
dc-micro-ohmmeter	dc-micro-ohmmeter-200a	DC micro-ohmmeter 200A	Micro-Ohmmeter	Doble	/assets/product-dc-micro-ohmmeter.png	{}	Microprocessor-based true DC micro-ohmmeter designed for testing EHV circuit-breaker contact resistances, bushing joints, welding joints, and low-resistance joints from 1 µΩ to 5 Ω at 200 A.		{"Microprocessor-based, true DC microohmmeter for EHV contact resistance","Measures resistance values from 1 micro-ohm to 5 ohms","Selectable true DC test current from 1A to 200A","Automatic thermal EMF suppression and 4-wire Kelvin measurement","High noise immunity in live energized 400 kV / 765 kV switchyards"}	[{"label": "Test Current", "value": "1 A to 200 A true DC programmable"}, {"label": "Resistance Range", "value": "1 µΩ to 5 Ω"}, {"label": "Resolution", "value": "0.1 µΩ at 200 A"}, {"label": "Accuracy", "value": "± 0.25% of reading"}]	{"EHV switchyard breaker contact resistance verification","Busbar bolted joints and isolator switch resistance testing","Generator rotor and stator connection resistance checks"}	{"Power Sector",Substations}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	generating-plant	\N	2026-09-17 17:33:31.600918+05:30	2026-09-17 17:33:31.600918+05:30
winding-resistance	winding-resistance-test-set	Winding Resistance Test set	Winding Resistance Test Set	Doble	/assets/product-winding-resistance.png	{}	Dual-channel simultaneous winding resistance test set with selectable test current from 1 A to 25 A, automatic transformer demagnetisation, and built-in thermal printer.		{"Selectable test current from 1A to 25A","Wide measuring range from 1 micro-ohm to 2000 Ohms","Dual resistance-reading input channels measure two winding resistances simultaneously","Automatic high-speed transformer core demagnetisation cycle","Built-in 2.5\\" wide thermal printer for on-site records"}	[{"label": "Current Range", "value": "1 A to 25 A DC"}, {"label": "Resistance Range", "value": "1 µΩ to 2000 Ω"}, {"label": "Channels", "value": "Dual input channels (Simultaneous HV & LV reading)"}, {"label": "Demagnetisation", "value": "Fully automatic core demagnetization"}, {"label": "Discharge Circuit", "value": "High-speed active energy absorption discharge unit"}]	{"Power transformer primary and secondary winding measurement","On-load tap changer (OLTC) dynamic resistance verification","Generator and reactor winding resistance assessment"}	{"Power Sector",Substations}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	generating-plant	\N	2026-09-17 17:33:31.602333+05:30	2026-09-17 17:33:31.602333+05:30
ir-tester-15kv	insulation-resistance-tester-1kv-15kv	Insulation Resistance tester from 1kV to 15kV	Insulation Resistance Tester	Chauvin Arnoux	/assets/product-ir-tester-15kv.png	{}	High-voltage insulation tester with range from 10 kΩ to 30 TΩ, test voltage from 40 V to 15 kV, 3 measurement filters, and automatic calculation of DAR, PI, DD and ΔR ratios.		{"Wide measurement range from 10 kΩ to 30 TΩ / test voltage from 40V to 15kV","3 selectable digital filters to optimize measurement stability in live switchyards","Automatic calculation of DAR / PI / DD / ΔR (ppm/V) ratios","Large backlit LCD screen with bargraph and R(t)+u(t), i(t) and i(u) curves","Step-voltage and burning modes for cable fault breakdown pinpointing"}	[{"label": "Voltage Range", "value": "40 V to 15,000 V (15 kV)"}, {"label": "Resistance Range", "value": "10 kΩ to 30 TΩ"}, {"label": "Diagnostic Ratios", "value": "DAR, PI, DD, ΔR (ppm/V)"}, {"label": "Filters", "value": "3 digital noise filters for substation interference"}, {"label": "Memory & Comm", "value": "Internal memory + USB optical interface"}]	{"Generator stator high-voltage insulation profiling","HV and EHV power cable insulation health checks","Substation transformer and CT/PT dielectric analysis"}	{"Power Sector",Substations}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	generating-plant	\N	2026-09-17 17:33:31.603659+05:30	2026-09-17 17:33:31.603659+05:30
drts64	relay-test-kit-drts64	Relay Test Kit DRTS64	Relay Testing Equipment	Doble	/assets/product-drts64.png	{}	Full-featured automatic relay test set with 6 current + 4 voltage generators for testing electromechanical, solid-state, numerical and IEC 61850 protection relays.		{"6 Current and 4 Voltage generators plus 1 battery simulator outputs","Current outputs: 6 x 32 A, 3 x 64 A, 1 x 128 A","Voltage outputs: 4 x 300 V at 100 VA.","Testing all relay technologies: electromechanical, solid state, numerical and IEC61850.","Internal GPS and IRIG-B interface for end-to-end tests","Complete library of relays from the major manufacturers"}	[{"label": "Current Generators", "value": "6 x 32 A / 3 x 64 A / 1 x 128 A"}, {"label": "Voltage Generators", "value": "4 x 300 V at 100 VA"}, {"label": "Battery Simulator", "value": "0 to 260 V DC output"}, {"label": "Protocol Support", "value": "IEC 61850 GOOSE & Sampled Values"}, {"label": "Synchronization", "value": "Internal GPS & IRIG-B interface"}, {"label": "Relay Compatibility", "value": "Electromechanical, Solid-State, Numerical, Substation IEDs"}]	{"Substation protection relay commissioning","Power generation and transmission protection","End-to-end synchronized line protection tests"}	{"Power Sector",Substations}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	t	generating-plant	\N	2026-09-17 17:33:31.605132+05:30	2026-09-17 17:33:31.605132+05:30
substation-test-system	substation-test-system	Substation Test System	Substation Commissioning & Maintenance System	Doble	/assets/product-substation-test-system.png	{}	Multifunction substation maintenance & commissioning test system for current, voltage and power transformers designed to perform primary tests requested in substations commissioning. It allows to perform accurate tests on CTs, VTs, PTs and ground grid.		{"Multifunction substation maintenance & commissioning test system for CTs, VTs, PTs and ground grid","Variable output frequency: 15 – 500 Hz","Power dissipation factor test with the optional module TD 5000","2000V AC high-pot test","PADS – Power Apparatus Diagnostic Software for automatic testing, assessment and report"}	[{"label": "Frequency Range", "value": "15 Hz to 500 Hz variable output"}, {"label": "Power Dissipation Factor", "value": "Optional TD 5000 module"}, {"label": "High-Pot Test", "value": "2000 V AC high-potential test"}, {"label": "Target Apparatus", "value": "Current (CT), Voltage (VT), Power Transformers & Ground Grid"}, {"label": "Software", "value": "PADS (Power Apparatus Diagnostic Software)"}]	{"Substation commissioning primary tests","CT, VT and power transformer diagnostic maintenance","Ground grid resistance and impedance testing","High-voltage dielectric and insulation integrity checks"}	{"Power Sector",Substations}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	transmission-segment	\N	2026-09-17 17:33:31.60636+05:30	2026-09-17 17:33:31.60636+05:30
ct-pt-analyser	ct-pt-analyser	CT / PT Analyser	CT / PT Analyser	Doble	/assets/product-ct-pt-analyser.png	{}	Single-setup testing of current and potential transformers — ratio, excitation knee-point, winding resistance, accuracy class and secondary burden testing.		{"Testing of CTs and PTs up to 2 kV (and 30 kV indirect DC method)","CT Explorer function automatically identifies unknown CT parameters","One-connection full test suite eliminates hazardous reconnection work","Assesses ratio error, phase displacement, excitation curve and knee-point"}	[{"label": "Output Voltage", "value": "Up to 2 kV AC / DC"}, {"label": "Knee Point Range", "value": "1 V to 30 kV (indirect method)"}, {"label": "Ratio Accuracy", "value": "0.05% typical"}, {"label": "Standards", "value": "IEC 60044-1/6, IEC 61869-2, IEEE C57.13"}]	{"Transmission line protection CT/PT commissioning","Revenue metering accuracy and burden verification","Knee-point and excitation saturation curve checks"}	{"Power Sector",Substations}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	transmission-segment	\N	2026-09-17 17:33:31.608007+05:30	2026-09-17 17:33:31.608007+05:30
step-touch-line-impedance	step-touch-line-impedance-test	Step & Touch and Line Impedance Test	Earth Testing Equipment	Doble	/assets/product-step-touch-line-impedance.png	{}	1–105 A test current output for substation soil resistivity, ground-grid integrity, step & touch voltage hazard testing and transmission line impedance verification.		{"Short-circuit proof up to 25 kA / 100 ms in live substation conditions","3-pole and 4-pole high-current Wenner / Schlumberger testing methods","Safe frequency-shifted injection suppresses power frequency noise","Substation grounding safety validation to IEEE 80 / EN 50522"}	[{"label": "Test Current", "value": "1 A to 105 A variable frequency"}, {"label": "Voltage Measurement", "value": "0.1 mV to 600 V"}, {"label": "Standards", "value": "IEEE 80, IEEE 81, EN 50522, IEC 61936-1"}, {"label": "Immunity", "value": "Frequency-selective voltmeter suppresses 50/60 Hz"}]	{"EHV transmission substation step and touch voltage verification","Substation ground-grid impedance and current distribution","Overhead transmission line zero-sequence impedance measurement"}	{"Power Sector",Substations,"Safety & Audits"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	transmission-segment	\N	2026-09-17 17:33:31.60953+05:30	2026-09-17 17:33:31.60953+05:30
earthing-safety-tools	earthing-short-circuiting-voltage-detector-safety-tools	Earthing & Short-Circuiting Device / Voltage Detector / Safety Tools	Voltage Detector & Safety Tools	Tietzsch	/assets/product-earthing-safety-tools.png	{}	Complete range of LV to EHV earthing & short-circuiting devices, phase clamps, telescopic insulating poles and capacitive voltage detectors rated 1 kV to 420 kV.		{"Voltage detectors covering 1 kV to 420 kV transmission systems","Full safety tool range: portable earthing sets, line clamps & sticks","Engineered for rugged outdoor transmission line maintenance","Tested according to IEC 61230 and IEC 61243-1 safety standards"}	[{"label": "Voltage Levels", "value": "1 kV to 420 kV"}, {"label": "Standards", "value": "IEC 61230 (Earthing), IEC 61243-1 (Voltage Detection)"}, {"label": "Clamping Range", "value": "Universal line clamps for round, flat and ball-stud conductors"}, {"label": "Insulating Material", "value": "High-dielectric fibre-glass reinforced resin"}]	{"Transmission line maintenance grounding & isolation","Substation bay safety grounding during outages","Lineman and technician personal safety protection"}	{"Power Sector",Substations,"Safety & Audits"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	transmission-segment	\N	2026-09-17 17:33:31.610966+05:30	2026-09-17 17:33:31.610966+05:30
earth-and-resistivity-tester	earth-and-resistivity-tester	Earth & Resistivity Tester	Earth & Soil Resistivity Tester	Chauvin Arnoux	/assets/product-earth-resistivity-tester.png	{}	Tester for all types of earth measurements, including pylon earth measurements (with the C.A 6474) - soil resistivity - earth coupling - ground potential - continuity & resistance.		{"3P measurement up to 10 kΩ and stray voltages up to 60 V RMS","4P and selective 4P measurement","Earth loop measurement with 2 clamps from 0.01Ω to 500Ω","Ground potential measurement & Pylon earth measurement with the C.A 6474","Soil resistivity measurement: calculates ρ using Wenner / Schlumberger methods","PADS – Power Apparatus Diagnostic Software for automatic testing, assessment and report"}	[{"label": "3P Earth Range", "value": "Up to 10 kΩ & stray voltages up to 60 V RMS"}, {"label": "4P Methods", "value": "4P and selective 4P measurement"}, {"label": "Loop Measurement", "value": "2 clamps from 0.01 Ω to 500 Ω"}, {"label": "Resistivity Methods", "value": "Wenner and Schlumberger calculations"}, {"label": "Pylon Earth", "value": "Supported with optional C.A 6474 accessory"}, {"label": "Diagnostic Software", "value": "PADS automatic testing, assessment & report"}]	{"High-voltage transmission pylon earth resistance testing","Substation soil resistivity surveys and earth coupling","Ground potential rise and step/touch safety verification","Industrial earthing system continuity and bonding tests"}	{"Power Sector",Substations,"Safety & Audits"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	transmission-segment	\N	2026-09-17 17:33:31.612313+05:30	2026-09-17 17:33:31.612313+05:30
insulation-tester-1kv	insulation-tester-1kv	Insulation Tester 1kV	Insulation Resistance Tester	Chauvin Arnoux	/assets/product-insulation-tester-1kv.png	{}	Digital insulation tester up to 11 GΩ at 1 kV with instant red-screen threshold alerts, 0–700 V AC/DC detection, and full IEC 61557 compliance for distribution systems.		{"Insulation measurement is possible in manual mode, locked mode or programmed-duration mode with the timer","CA 6528 indicates the test results instantaneously: the screen turns red if the threshold is overrun","Voltage: 0 to 700 VAC/DC, Insulation: up to 11 GΩ","Automatic voltage detection","Compliant with IEC 61557-1-2-4-10"}	[{"label": "Test Voltages", "value": "50 V, 100 V, 250 V, 500 V, 1000 V"}, {"label": "Insulation Range", "value": "Up to 11 GΩ"}, {"label": "Continuity", "value": "200 mA current with buzzer"}, {"label": "Display", "value": "Dual backlit display with colour Pass/Fail threshold"}, {"label": "Safety Rating", "value": "CAT IV 600 V"}]	{"Distribution transformer secondary cabling audits","Motor control centers (MCC) and distribution panels","Industrial facility routine insulation health checks"}	{"Power Sector","Plant Maintenance"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	distribution	\N	2026-09-17 17:33:31.613738+05:30	2026-09-17 17:33:31.613738+05:30
earth-tester	earth-tester	Earth Tester	Earth Testing Equipment	Chauvin Arnoux	/assets/product-earth-tester.png	{}	5-in-1 multi-method earth tester: 3P earth, 4P selective, soil resistivity, ground coupling, and 2-clamp loop testing across 0.001 Ω to 100 kΩ.		{"Measurement starting from 0.001Ω upto 100kΩ","For soil resistivity measurements, simply program the distances used for the measurement and the instrument automatically calculates r using the Wenner or Schlumberger methods.","Adjustment of the measurement frequency between 41 Hz and 512 Hz (3P & 4P measurements)","5 in 1: Earth • Selective earth• Resistivity • Coupling • Continuity"}	[{"label": "Resistance Range", "value": "0.001 Ω to 100 kΩ"}, {"label": "Test Methods", "value": "3P, 4P, Selective (1 clamp), Dual-clamp (stakeless), Resistivity (ρ)"}, {"label": "Frequency", "value": "41 Hz to 512 Hz selectable"}, {"label": "Resistivity Methods", "value": "Wenner and Schlumberger formulas built-in"}, {"label": "Safety Rating", "value": "CAT IV 50 V"}]	{"Distribution substation earth pit resistance testing","Greenfield soil resistivity surveys for new sub-stations","Surge arrester and lightning protection earthing verification"}	{"Power Sector","Plant Maintenance","Safety & Audits"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	distribution	\N	2026-09-17 17:33:31.61517+05:30	2026-09-17 17:33:31.61517+05:30
ca8345	power-quality-analyzer-ca-8345	Power Quality Analyzer CA 8345	Power Quality Analyzer	Chauvin Arnoux	/assets/product-ca8345.png	{}	IEC 61000-4-30 Class A Edition 3 power quality analyzer with 4 voltage and 4 current inputs, high-speed transient capture, true inrush and comprehensive harmonic analysis.		{"Full compliance with IEC 61000-4-30 Class A Ed 3, with 4 voltage and 4 current input.","Voltage ranges up to 1000V AC/DC.","Current measurement will be more than 5000A using clamp.","Transient, recording, alarm, true inrush and complete power analysis.","Electrical network monitoring with setting of alarms"}	[{"label": "Standard Class", "value": "IEC 61000-4-30 Class A Edition 3"}, {"label": "Channels", "value": "4 Voltage + 4 Current Inputs"}, {"label": "Voltage Range", "value": "Up to 1000 V AC / DC"}, {"label": "Current Range", "value": "5 mA to 10,000 A (sensor dependent)"}, {"label": "Harmonics", "value": "Up to 63rd order + Interharmonics"}]	{"Power sector grid compliance and utility power quality audits","Heavy industrial facility energy efficiency audits","Renewable energy (solar / wind) grid tie-in analysis"}	{"Power Sector","Plant Maintenance"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	t	distribution	\N	2026-09-17 17:33:31.616363+05:30	2026-09-17 17:33:31.616363+05:30
ac-dc-current-clamp	ac-dc-current-clamp	AC-DC Current Clamp	Current Measurement & Probes	Chauvin Arnoux	/assets/product-ac-dc-current-clamp.png	{}	High-precision AC-DC current clamp engineered by Chauvin Arnoux for current measurement from 100mA to 100A peak with 100 kHz bandwidth.		{"Measurement range : 100mA-100A peak","Bandwidth : 100 kHz (-3 dB)","Clamping diameter 11.8 mm","Precision AC and DC current waveform acquisition"}	[{"label": "Measurement Range", "value": "100 mA to 100 A peak"}, {"label": "Bandwidth", "value": "100 kHz (-3 dB)"}, {"label": "Clamping Diameter", "value": "11.8 mm"}, {"label": "Output", "value": "BNC / Lead interface for oscilloscopes & power analysers"}]	{"Power distribution current monitoring and waveform capture","Inverter and drive output AC/DC current measurement","Leakage and transient current troubleshooting"}	{"Power Sector","Plant Maintenance"}	[{"href": "#", "type": "brochure", "label": "Product Brochure (PDF)"}, {"href": "#", "type": "datasheet", "label": "Technical Datasheet (PDF)"}]	f	distribution	\N	2026-09-17 17:33:31.617385+05:30	2026-09-17 17:33:31.617385+05:30
\.


--
-- Data for Name: projects; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.projects (id, slug, title, industry, service_type, product_category, client_type, image, challenge, solution, result, products_used, services_provided, results_achieved, gallery, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: services; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.services (id, slug, route, title, short_desc, overview, image, provides, benefits, process, industries, product_categories, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: site_settings; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.site_settings (key, value, updated_at) FROM stdin;
company_name	Shylendra Electronics	2026-09-17 17:04:33.993237+05:30
contact_email	info@shylendraelectronics.in	2026-09-17 17:04:33.993237+05:30
contact_phone	+91 98451 86114	2026-09-17 17:04:33.993237+05:30
landline_number	+91-80-26633195	2026-09-17 17:04:33.993237+05:30
whatsapp_number	+91 98451 86114	2026-09-17 17:04:33.993237+05:30
office_address	3rd Floor, 52, 9th Main Rd, Jaya Nagar 1st Block, Jayanagar 3rd Block, Jayanagar, Bengaluru, Karnataka 560011, India	2026-09-17 17:04:33.993237+05:30
working_hours	Monday – Saturday: 9:00 AM – 6:30 PM	2026-09-17 17:04:33.993237+05:30
google_maps_url	https://www.google.com/maps?q=3rd+Floor,+52,+9th+Main+Rd,+Jayanagar,+Bengaluru,+Karnataka+560011&output=embed	2026-09-17 17:04:33.993237+05:30
\.


--
-- Name: admin_users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.admin_users_id_seq', 33, true);


--
-- Name: contact_inquiries_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.contact_inquiries_id_seq', 4, true);


--
-- Name: job_applications_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.job_applications_id_seq', 1, true);


--
-- Name: admin_users admin_users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.admin_users
    ADD CONSTRAINT admin_users_pkey PRIMARY KEY (id);


--
-- Name: admin_users admin_users_username_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.admin_users
    ADD CONSTRAINT admin_users_username_key UNIQUE (username);


--
-- Name: brands brands_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.brands
    ADD CONSTRAINT brands_pkey PRIMARY KEY (id);


--
-- Name: brands brands_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.brands
    ADD CONSTRAINT brands_slug_key UNIQUE (slug);


--
-- Name: contact_inquiries contact_inquiries_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.contact_inquiries
    ADD CONSTRAINT contact_inquiries_pkey PRIMARY KEY (id);


--
-- Name: industries industries_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.industries
    ADD CONSTRAINT industries_pkey PRIMARY KEY (id);


--
-- Name: industries industries_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.industries
    ADD CONSTRAINT industries_slug_key UNIQUE (slug);


--
-- Name: job_applications job_applications_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job_applications
    ADD CONSTRAINT job_applications_pkey PRIMARY KEY (id);


--
-- Name: job_openings job_openings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job_openings
    ADD CONSTRAINT job_openings_pkey PRIMARY KEY (id);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);


--
-- Name: products products_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_slug_key UNIQUE (slug);


--
-- Name: projects projects_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_pkey PRIMARY KEY (id);


--
-- Name: projects projects_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_slug_key UNIQUE (slug);


--
-- Name: services services_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.services
    ADD CONSTRAINT services_pkey PRIMARY KEY (id);


--
-- Name: services services_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.services
    ADD CONSTRAINT services_slug_key UNIQUE (slug);


--
-- Name: site_settings site_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.site_settings
    ADD CONSTRAINT site_settings_pkey PRIMARY KEY (key);


--
-- Name: job_applications job_applications_job_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job_applications
    ADD CONSTRAINT job_applications_job_id_fkey FOREIGN KEY (job_id) REFERENCES public.job_openings(id) ON DELETE SET NULL;


--
-- PostgreSQL database dump complete
--

\unrestrict lX1RqFp4CZ8CUNfpJ3VNSf4EVvzCMZfYIrsAKQuBJDPKtf6T2SalErXKgODB1YU

