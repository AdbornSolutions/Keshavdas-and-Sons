import { geoNaturalEarth1, geoPath } from "d3-geo";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { feature } from "topojson-client";
import worldData from "world-atlas/countries-110m.json";

const MAP_WIDTH = 1240;
const MAP_HEIGHT = 646;
const ROUTE_DURATION = 3.5;

const INDIA = {
  name: "India",
  coordinates: [78.9629, 20.5937],
};

const destinations = [
  {
    id: "usa",
    name: "USA",
    coordinates: [-98.5795, 39.8283],
    delay: 0,
    labelOffset: [-16, 21],
    labelAnchor: "end",
  },
  {
    id: "uk",
    name: "UK",
    coordinates: [-3.436, 55.3781],
    delay: 0.5,
    labelOffset: [-14, -13],
    labelAnchor: "end",
  },
  {
    id: "australia",
    name: "Australia",
    coordinates: [133.7751, -25.2744],
    delay: 1,
    labelOffset: [-12, 28],
    labelAnchor: "end",
  },
  {
    id: "japan",
    name: "Japan",
    coordinates: [138.2529, 36.2048],
    delay: 1.5,
    labelOffset: [14, -14],
    labelAnchor: "start",
  },
  {
    id: "south-korea",
    name: "South Korea",
    coordinates: [127.7669, 35.9078],
    delay: 2,
    labelOffset: [-15, -24],
    labelAnchor: "end",
  },
  {
    id: "philippines",
    name: "Philippines",
    coordinates: [121.774, 12.8797],
    delay: 2.5,
    labelOffset: [15, 22],
    labelAnchor: "start",
  },
  {
    id: "thailand",
    name: "Thailand",
    coordinates: [100.9925, 15.87],
    delay: 3,
    labelOffset: [12, -20],
    labelAnchor: "start",
  },
  {
    id: "canada",
    name: "Canada",
    coordinates: [-106.3468, 56.1304],
    delay: 3.5,
    labelOffset: [14, -15],
    labelAnchor: "start",
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    coordinates: [172.5, -41.5],
    delay: 4,
    labelOffset: [-14, 26],
    labelAnchor: "end",
  },
];

// Curved route from India to destination
function createCurve(start, end) {
  const [x1, y1] = start;
  const [x2, y2] = end;

  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  const distance = Math.hypot(
    x2 - x1,
    y2 - y1
  );

  const curveHeight = Math.min(
    distance * 0.2,
    95
  );

  return `
    M ${x1} ${y1}
    Q ${midX} ${midY - curveHeight}
    ${x2} ${y2}
  `;
}

// ==========================================
// DESTINATION MARKER AND LABEL
// ==========================================
function DestinationMarker({
  route,
  glowId,
  reducedMotion,
}) {
  const [x, y] = route.position;
  const [offsetX, offsetY] = route.labelOffset;

  const labelX = x + offsetX;
  const labelY = y + offsetY;

  const labelWidth = Math.max(
    38,
    route.name.length * 7 + 20
  );

  let rectX = labelX;

  if (route.labelAnchor === "end") {
    rectX = labelX - labelWidth;
  } else if (route.labelAnchor === "middle") {
    rectX = labelX - labelWidth / 2;
  }

  return (
    <g
      className={
        reducedMotion
          ? ""
          : "international-arrival-marker"
      }
      style={
        reducedMotion
          ? { opacity: 1 }
          : {
              animationDelay: `${
                route.delay + ROUTE_DURATION
              }s`,
            }
      }
    >
      {/* Destination glow */}
      <circle
        cx={x}
        cy={y}
        r="11"
        fill="#FFCA61"
        opacity="0.3"
      />

      {/* Destination orange dot */}
      <circle
        cx={x}
        cy={y}
        r="6"
        fill="#FF9436"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        filter={`url(#${glowId})`}
      />

      <circle
        cx={x}
        cy={y}
        r="2.5"
        fill="#FFFFFF"
      />

      {/* Label connector */}
      <line
        x1={x}
        y1={y}
        x2={labelX}
        y2={labelY}
        stroke="#FFD57B"
        strokeWidth="0.8"
        strokeOpacity="0.85"
      />

      {/* Label box */}
      <rect
        x={rectX}
        y={labelY - 18}
        width={labelWidth}
        height="24"
        rx="6"
        fill="#102C5C"
        fillOpacity="0.96"
        stroke="#E4BC69"
        strokeWidth="0.8"
      />

      {/* Label text */}
      <text
        x={rectX + labelWidth / 2}
        y={labelY - 2}
        fill="#FFFFFF"
        fontSize="12"
        fontWeight="500"
        textAnchor="middle"
      >
        {route.name}
      </text>
    </g>
  );
}

// ==========================================
// INDIVIDUAL ANIMATED CONNECTION
// ==========================================
function AnimatedRoute({
  route,
  gradientId,
  glowId,
  reducedMotion,
}) {
  if (reducedMotion) {
    return (
      <path
        d={route.path}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="2"
        strokeLinecap="round"
      />
    );
  }

  return (
    <g>
      {/* Line grows from India */}
      <path
        d={route.path}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="2"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="100"
        strokeDashoffset="100"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="100"
          to="0"
          dur={`${ROUTE_DURATION}s`}
          begin={`${route.delay}s`}
          fill="freeze"
          repeatCount="1"
          calcMode="linear"
        />
      </path>

      {/* Moving orange dot */}
      <circle
        r="5"
        fill="#FF9436"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        filter={`url(#${glowId})`}
        opacity="0"
      >
        {/* Dot appears when route starts */}
        <animate
          attributeName="opacity"
          from="0"
          to="1"
          dur="0.01s"
          begin={`${route.delay}s`}
          fill="freeze"
        />

        {/* Dot moves with the line */}
        <animateMotion
          path={route.path}
          dur={`${ROUTE_DURATION}s`}
          begin={`${route.delay}s`}
          fill="freeze"
          repeatCount="1"
          calcMode="linear"
        />

        {/* Permanent destination marker takes over */}
        <animate
          attributeName="opacity"
          from="1"
          to="0"
          dur="0.01s"
          begin={`${
            route.delay + ROUTE_DURATION
          }s`}
          fill="freeze"
        />
      </circle>
    </g>
  );
}

// ==========================================
// ANIMATED INTERNATIONAL WORLD MAP
// ==========================================
function AnimatedInternationalMap() {
  const mapRef = useRef(null);

  const [startAnimation, setStartAnimation] =
    useState(() => typeof IntersectionObserver === "undefined");

  const [reducedMotion, setReducedMotion] =
    useState(false);

  const instanceId = useId().replace(/:/g, "");

  const glowId = `international-glow-${instanceId}`;
  const gradientId = `international-gradient-${instanceId}`;
  const indiaGlowId = `international-india-${instanceId}`;

  // Respect reduced motion preferences
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updatePreference = () => {
      setReducedMotion(mediaQuery.matches);
    };

    updatePreference();

    mediaQuery.addEventListener(
      "change",
      updatePreference
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        updatePreference
      );
    };
  }, []);

  // Start animation only when map becomes visible
  useEffect(() => {
    const element = mapRef.current;

    if (
      !element ||
      startAnimation ||
      typeof IntersectionObserver === "undefined"
    )
      return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartAnimation(true);
          observer.disconnect();
        }
      },
      {
        root: null,
        threshold: 0.2,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [startAnimation]);

  // Generate world map without Antarctica
  const {
    countries,
    pathGenerator,
    indiaPosition,
    routes,
  } = useMemo(() => {
    const countryFeatures = feature(
      worldData,
      worldData.objects.countries
    ).features;

    const filteredCountries =
      countryFeatures.filter(
        (country) =>
          Number(country.id) !== 10
      );

    const projection = geoNaturalEarth1().fitExtent(
      [
        [25, 25],
        [MAP_WIDTH - 25, MAP_HEIGHT - 25],
      ],
      {
        type: "FeatureCollection",
        features: filteredCountries,
      }
    );

    const pathGenerator = geoPath(projection);

    const indiaPosition = projection(
      INDIA.coordinates
    );

    const routes = destinations
      .map((destination) => {
        const position = projection(
          destination.coordinates
        );

        if (
          !position ||
          !indiaPosition
        ) {
          return null;
        }

        return {
          ...destination,
          position,
          path: createCurve(
            indiaPosition,
            position
          ),
        };
      })
      .filter(Boolean);

    return {
      countries: filteredCountries,
      pathGenerator,
      indiaPosition,
      routes,
    };
  }, []);

  const indiaX = indiaPosition?.[0] ?? 0;
  const indiaY = indiaPosition?.[1] ?? 0;

  return (
    <div
      ref={mapRef}
      className="
        relative h-full w-full
        overflow-hidden
      "
    >
      <svg
        key={
          startAnimation
            ? "international-animated"
            : "international-idle"
        }
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        preserveAspectRatio="xMidYMid meet"
        className="block h-full w-full"
        role="img"
        aria-label="Animated connections from India to international pharmaceutical markets"
      >
        <defs>
          {/* Glow filter */}
          <filter
            id={glowId}
            x="-150%"
            y="-150%"
            width="400%"
            height="400%"
          >
            <feGaussianBlur
              stdDeviation="4"
              result="blur"
            />

            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Route gradient */}
          <linearGradient
            id={gradientId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop
              offset="0%"
              stopColor="#FF9436"
            />

            <stop
              offset="55%"
              stopColor="#FBCB61"
            />

            <stop
              offset="100%"
              stopColor="#FFE3A2"
            />
          </linearGradient>

          {/* India glow gradient */}
          <radialGradient id={indiaGlowId}>
            <stop
              offset="0%"
              stopColor="#FF9436"
              stopOpacity="0.65"
            />

            <stop
              offset="100%"
              stopColor="#FF9436"
              stopOpacity="0"
            />
          </radialGradient>
        </defs>

        {/* WORLD MAP */}
        <g>
          {countries.map((country, index) => {
            const isIndia =
              Number(country.id) === 356;

            return (
              <path
                key={country.id ?? index}
                d={
                  pathGenerator(country) || ""
                }
                fill={
                  isIndia
                    ? "#FFAD47"
                    : "#9DAFC7"
                }
                fillOpacity={
                  isIndia ? 0.95 : 0.8
                }
                stroke={
                  isIndia
                    ? "#FFD98A"
                    : "#54749D"
                }
                strokeWidth={
                  isIndia ? 1.5 : 0.65
                }
                strokeLinejoin="round"
              />
            );
          })}
        </g>

        {/* ANIMATED ROUTES */}
        {startAnimation && (
          <g>
            {routes.map((route) => (
              <AnimatedRoute
                key={route.id}
                route={route}
                gradientId={gradientId}
                glowId={glowId}
                reducedMotion={reducedMotion}
              />
            ))}
          </g>
        )}

        {/* DESTINATION DOTS AND LABELS */}
        {startAnimation && (
          <g>
            {routes.map((route) => (
              <DestinationMarker
                key={route.id}
                route={route}
                glowId={glowId}
                reducedMotion={reducedMotion}
              />
            ))}
          </g>
        )}

        {/* INDIA ORIGIN */}
        <g>
          {/* India glow */}
          <circle
            cx={indiaX}
            cy={indiaY}
            r="32"
            fill={`url(#${indiaGlowId})`}
            className={
              reducedMotion
                ? ""
                : "international-india-glow"
            }
          />

          {/* India pulse rings */}
          {!reducedMotion && (
            <>
              <circle
                cx={indiaX}
                cy={indiaY}
                r="12"
                fill="none"
                stroke="#FFD27A"
                strokeWidth="2"
                className="international-india-ring"
              />

              <circle
                cx={indiaX}
                cy={indiaY}
                r="12"
                fill="none"
                stroke="#FFD27A"
                strokeWidth="2"
                className="international-india-ring"
                style={{
                  animationDelay: "1.2s",
                }}
              />
            </>
          )}

          {/* India point */}
          <circle
            cx={indiaX}
            cy={indiaY}
            r="6"
            fill="#FF9436"
            stroke="#FFFFFF"
            strokeWidth="2"
          />

          {/* India label */}
          <g
            transform={`translate(${
              indiaX - 85
            }, ${indiaY + 15})`}
          >
            <rect
              width="87"
              height="30"
              rx="8"
              fill="#102C5C"
              stroke="#FFD27A"
              strokeOpacity="0.7"
            />

            <text
              x="43.5"
              y="19"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="600"
              letterSpacing="1"
              textAnchor="middle"
            >
              INDIA
            </text>
          </g>
        </g>
      </svg>

      {/* Animation styles */}
      <style>{`
        .international-arrival-marker {
          opacity: 0;
          animation: showInternationalDestination
            0.01s linear forwards;
        }

        @keyframes showInternationalDestination {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        .international-india-ring {
          transform-box: fill-box;
          transform-origin: center;
          animation: internationalIndiaRing
            2.5s ease-out infinite;
        }

        @keyframes internationalIndiaRing {
          0% {
            transform: scale(0.6);
            opacity: 1;
          }

          100% {
            transform: scale(3.4);
            opacity: 0;
          }
        }

        .international-india-glow {
          transform-box: fill-box;
          transform-origin: center;
          animation: internationalIndiaGlow
            3s ease-in-out infinite;
        }

        @keyframes internationalIndiaGlow {
          0%, 100% {
            opacity: 0.5;
            transform: scale(0.9);
          }

          50% {
            opacity: 1;
            transform: scale(1.3);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .international-arrival-marker,
          .international-india-ring,
          .international-india-glow {
            animation: none !important;
          }

          .international-arrival-marker {
            opacity: 1 !important;
          }

          .international-india-ring {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

// ==========================================
// MAIN INTERNATIONAL MARKETS COMPONENT
// ==========================================
export default function InternationalMarkets() {
  return (
    <section
      id="international-markets"
      className="
        relative w-full overflow-hidden
        bg-[#29436D] text-white
      "
    >
      <div
        className="
          relative mx-auto w-full
          max-w-[1440px] lg:min-w-[90%]
          px-5 py-12
          sm:px-8 sm:py-16
          lg:px-[80px]
          xl:h-[1086px]
          xl:px-[76px]
          xl:pt-[106px]
          xl:pb-[75px]
        "
      >
        {/* TOP HEADING AND DESCRIPTION */}
        <div
          className="
            relative z-10
            flex flex-col
            items-start justify-between
            gap-6
            md:flex-row md:items-end
            md:gap-10
            xl:items-end
          "
        >
          {/* Left heading */}
          <div className="w-full max-w-[650px]">
            {/* Eyebrow */}
            <p
              className="
                mb-[18px]
                text-[10px]
                font-medium
                tracking-[2px]
                text-[#F5D18E]
                sm:text-[12px]
                xl:text-[13px]
              "
            >
              An International Perspective
            </p>

            {/* Main heading */}
            <h2
              className="
                text-[30px]
                font-semibold
                leading-[1.08]
                tracking-[-0.8px]
                text-white
                sm:text-[40px]
                lg:text-[45px]
                xl:text-[49px]
                xl:tracking-[-1.2px]
              "
            >
              Connecting Indian
              <br className="hidden sm:block" /> Pharmaceuticals With
              <br className="hidden sm:block" /> International Markets
            </h2>
          </div>

          {/* Right description */}
          <p
            className="
              max-w-[440px]
              text-[13px]
              font-normal
              leading-[1.7]
              text-[#BDCCE0]
              sm:text-[15px]
              lg:text-[16px]
              xl:mb-[8px]
            "
          >
            Exploring business opportunities across international healthcare
            markets through pharmaceutical exports and product sourcing.
          </p>
        </div>

        {/* WORLD MAP AREA */}
        <div
          className="
            relative mt-[45px]
            w-full
            sm:mt-[55px]
            lg:mt-[60px]
            xl:mt-[50px]
          "
        >
          <div
            className="
              relative w-full
              aspect-[1288/650]
            "
          >
            {/* NEW ANIMATED WORLD MAP */}
            <AnimatedInternationalMap />

            {/* PERSPECTIVE GLASS CARD — UNCHANGED */}
            <div
              className="
                absolute
                bottom-[6%] left-[0%]
                z-10
                w-[38%]
                max-w-[300px]
                rounded-[12px]
                border border-white/10
                bg-white/[0.08]
                p-[12px]
                shadow-[0_8px_24px_rgba(0,0,0,0.06)]
                backdrop-blur-[8px]

                sm:bottom-[7%]
                sm:w-[32%]
                sm:p-[17px]

                lg:bottom-[8%]
                lg:w-[290px]
                lg:p-[20px]

                xl:bottom-[10%]
                xl:left-[0%]
                xl:w-[300px]
                xl:rounded-[14px]
                xl:p-[22px]
              "
            >
              {/* Card eyebrow */}
              <span
                className="
                  block
                  text-[8px]
                  font-medium
                  tracking-[0.8px]
                  text-[#F5D18E]
                  sm:text-[10px]
                  lg:text-[11px]
                  xl:text-[12px]
                "
              >
                Our perspective
              </span>

              {/* Card heading */}
              <p
                className="
                  mt-[7px]
                  text-[10px]
                  font-medium
                  leading-[1.3]
                  tracking-[-0.1px]
                  text-white

                  sm:text-[13px]
                  lg:text-[17px]
                  xl:mt-[9px]
                  xl:text-[19px]
                "
              >
                From Product Enquiries to
                <br className="hidden sm:block" /> International Sourcing
                <br className="hidden sm:block" /> Conversations
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
