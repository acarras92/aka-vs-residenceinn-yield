window.DASHBOARD_DATA = {
  "meta": {
    "title": "Extended-Stay Yield Discipline \u2014 AKA vs DC Residence Inns",
    "subtitle": "AKA White House + DC Residence Inns \u00b7 Brand.com LOS=1 \u00b7 366-day forward window",
    "source_file": "lighthouse_brandcom_residenceinn_los1_fresh_2026-05-20.xlsx",
    "channel": "brandcom",
    "los": 1,
    "n_dates": 366,
    "date_min": "2026-05-20",
    "date_max": "2027-05-20",
    "market_demand_window_dates": 61,
    "generated": "2026-05-21",
    "dow_order": [
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri",
      "Sat",
      "Sun"
    ],
    "thresholds": {
      "demand_r": 0.3,
      "dow_variance": 0.1,
      "flatness_band_pct": 5,
      "flatness_reference_line": 10
    },
    "property_order": [
      "aka_white_house",
      "ri_downtown",
      "ri_dupont_circle",
      "ri_foggy_bottom",
      "ri_national_mall"
    ],
    "anchor_validation": [
      {
        "property": "ri_foggy_bottom",
        "arrival_date": "2026-10-19",
        "parsed_usd": 339.0,
        "source_usd": 339,
        "match": true
      },
      {
        "property": "ri_dupont_circle",
        "arrival_date": "2026-10-10",
        "parsed_usd": 349.0,
        "source_usd": 349,
        "match": true
      },
      {
        "property": "ri_foggy_bottom",
        "arrival_date": "2026-06-15",
        "parsed_usd": 344.0,
        "source_usd": 344,
        "match": true
      }
    ]
  },
  "verdict_table": [
    {
      "property": "aka_white_house",
      "display": "AKA White House",
      "verdict": "ANTI_YIELDS",
      "flatness_pct": 61.0,
      "demand_r": null,
      "dow_variance": null,
      "rule1_pass": null,
      "rule2_pass": null,
      "is_reference": true,
      "note": "existing AKA multi-channel RM dashboard",
      "computed_this_dataset": {
        "flatness_pct": 54.04255319148936,
        "demand_r": 0.2880271741764517,
        "dow_variance": 0.16161104829828132,
        "verdict": "PARTIALLY_DYNAMIC"
      }
    },
    {
      "property": "ri_downtown",
      "display": "Residence Inn DC / Downtown",
      "verdict": "DYNAMIC",
      "flatness_pct": 22.692307692307693,
      "demand_r": 0.3626189812908552,
      "dow_variance": 0.45540970145276294,
      "rule1_pass": true,
      "rule2_pass": true,
      "is_reference": false,
      "note": ""
    },
    {
      "property": "ri_dupont_circle",
      "display": "Residence Inn DC / Dupont Circle",
      "verdict": "PARTIALLY_DYNAMIC",
      "flatness_pct": 24.67105263157895,
      "demand_r": 0.2353664856158209,
      "dow_variance": 0.42637890731640216,
      "rule1_pass": false,
      "rule2_pass": true,
      "is_reference": false,
      "note": ""
    },
    {
      "property": "ri_foggy_bottom",
      "display": "Residence Inn DC Foggy Bottom",
      "verdict": "DYNAMIC",
      "flatness_pct": 21.80094786729858,
      "demand_r": 0.4610515002392274,
      "dow_variance": 0.30532141136224317,
      "rule1_pass": true,
      "rule2_pass": true,
      "is_reference": false,
      "note": ""
    },
    {
      "property": "ri_national_mall",
      "display": "Residence Inn DC National Mall",
      "verdict": "PARTIALLY_DYNAMIC",
      "flatness_pct": 28.77906976744186,
      "demand_r": 0.2882762160660656,
      "dow_variance": 0.32321014785484414,
      "rule1_pass": false,
      "rule2_pass": true,
      "is_reference": false,
      "note": ""
    }
  ],
  "scatter": {
    "aka_white_house": {
      "points": [
        {
          "x": 61.62,
          "y": 716.0
        },
        {
          "x": 22.14,
          "y": 716.0
        },
        {
          "x": 15.17,
          "y": 203.0
        },
        {
          "x": 27.32,
          "y": 293.0
        },
        {
          "x": 35.34,
          "y": 293.0
        },
        {
          "x": 32.24,
          "y": 248.0
        },
        {
          "x": 34.33,
          "y": 248.0
        },
        {
          "x": 36.94,
          "y": 248.0
        },
        {
          "x": 20.3,
          "y": 248.0
        },
        {
          "x": 61.75,
          "y": 473.0
        },
        {
          "x": 93.55,
          "y": 621.0
        },
        {
          "x": 61.69,
          "y": 302.0
        },
        {
          "x": 61.26,
          "y": 230.0
        },
        {
          "x": 64.11,
          "y": 230.0
        },
        {
          "x": 26.32,
          "y": 230.0
        },
        {
          "x": 59.49,
          "y": 446.0
        },
        {
          "x": 81.49,
          "y": 572.0
        },
        {
          "x": 78.7,
          "y": 500.0
        },
        {
          "x": 61.27,
          "y": 473.0
        },
        {
          "x": 68.42,
          "y": 473.0
        },
        {
          "x": 76.91,
          "y": 653.0
        },
        {
          "x": 33.89,
          "y": 716.0
        },
        {
          "x": 62.53,
          "y": 293.0
        },
        {
          "x": 79.43,
          "y": 293.0
        },
        {
          "x": 66.27,
          "y": 293.0
        },
        {
          "x": 38.45,
          "y": 230.0
        },
        {
          "x": 33.75,
          "y": 203.0
        },
        {
          "x": 64.16,
          "y": 383.0
        },
        {
          "x": 69.05,
          "y": 446.0
        },
        {
          "x": 71.4,
          "y": 446.0
        },
        {
          "x": 71.85,
          "y": 446.0
        },
        {
          "x": 79.57,
          "y": 383.0
        },
        {
          "x": 90.36,
          "y": 383.0
        },
        {
          "x": 37.34,
          "y": 176.0
        },
        {
          "x": 43.94,
          "y": 176.0
        },
        {
          "x": 59.56,
          "y": 176.0
        },
        {
          "x": 33.22,
          "y": 293.0
        },
        {
          "x": 32.93,
          "y": 383.0
        },
        {
          "x": 60.03,
          "y": 1391.0
        },
        {
          "x": 69.37,
          "y": 1391.0
        },
        {
          "x": 56.27,
          "y": 383.0
        },
        {
          "x": 34.79,
          "y": 293.0
        },
        {
          "x": 39.08,
          "y": 293.0
        },
        {
          "x": 39.6,
          "y": 293.0
        },
        {
          "x": 36.8,
          "y": 293.0
        },
        {
          "x": 31.28,
          "y": 293.0
        },
        {
          "x": 36.1,
          "y": 293.0
        },
        {
          "x": 53.29,
          "y": 293.0
        },
        {
          "x": 59.28,
          "y": 293.0
        },
        {
          "x": 66.98,
          "y": 293.0
        },
        {
          "x": 98.6,
          "y": 293.0
        }
      ],
      "r": 0.2880271741764517,
      "n": 51
    },
    "ri_downtown": {
      "points": [
        {
          "x": 61.62,
          "y": 429.0
        },
        {
          "x": 22.14,
          "y": 279.0
        },
        {
          "x": 23.12,
          "y": 189.0
        },
        {
          "x": 15.17,
          "y": 189.0
        },
        {
          "x": 27.32,
          "y": 269.0
        },
        {
          "x": 93.55,
          "y": 549.0
        },
        {
          "x": 61.69,
          "y": 419.0
        },
        {
          "x": 61.26,
          "y": 229.0
        },
        {
          "x": 64.11,
          "y": 219.0
        },
        {
          "x": 26.32,
          "y": 299.0
        },
        {
          "x": 61.27,
          "y": 279.0
        },
        {
          "x": 68.42,
          "y": 399.0
        },
        {
          "x": 33.89,
          "y": 339.0
        },
        {
          "x": 62.53,
          "y": 509.0
        },
        {
          "x": 79.43,
          "y": 509.0
        },
        {
          "x": 66.27,
          "y": 479.0
        },
        {
          "x": 71.4,
          "y": 679.0
        },
        {
          "x": 71.85,
          "y": 329.0
        },
        {
          "x": 79.57,
          "y": 289.0
        },
        {
          "x": 56.27,
          "y": 339.0
        },
        {
          "x": 34.79,
          "y": 299.0
        },
        {
          "x": 39.08,
          "y": 299.0
        },
        {
          "x": 39.6,
          "y": 299.0
        },
        {
          "x": 36.8,
          "y": 239.0
        },
        {
          "x": 60.1,
          "y": 279.0
        },
        {
          "x": 63.4,
          "y": 279.0
        },
        {
          "x": 31.28,
          "y": 179.0
        },
        {
          "x": 36.1,
          "y": 309.0
        },
        {
          "x": 53.29,
          "y": 309.0
        },
        {
          "x": 59.28,
          "y": 239.0
        },
        {
          "x": 66.98,
          "y": 289.0
        },
        {
          "x": 98.11,
          "y": 279.0
        },
        {
          "x": 99.42,
          "y": 279.0
        },
        {
          "x": 98.6,
          "y": 209.0
        }
      ],
      "r": 0.3626189812908552,
      "n": 34
    },
    "ri_dupont_circle": {
      "points": [
        {
          "x": 61.62,
          "y": 389.0
        },
        {
          "x": 22.14,
          "y": 309.0
        },
        {
          "x": 26.54,
          "y": 279.0
        },
        {
          "x": 54.92,
          "y": 304.0
        },
        {
          "x": 23.12,
          "y": 229.0
        },
        {
          "x": 15.17,
          "y": 189.0
        },
        {
          "x": 27.32,
          "y": 319.0
        },
        {
          "x": 35.34,
          "y": 319.0
        },
        {
          "x": 32.24,
          "y": 279.0
        },
        {
          "x": 34.33,
          "y": 279.0
        },
        {
          "x": 36.94,
          "y": 279.0
        },
        {
          "x": 20.3,
          "y": 269.0
        },
        {
          "x": 61.75,
          "y": 329.0
        },
        {
          "x": 93.8,
          "y": 429.0
        },
        {
          "x": 93.55,
          "y": 349.0
        },
        {
          "x": 61.69,
          "y": 339.0
        },
        {
          "x": 61.26,
          "y": 279.0
        },
        {
          "x": 64.11,
          "y": 279.0
        },
        {
          "x": 26.32,
          "y": 259.0
        },
        {
          "x": 59.49,
          "y": 349.0
        },
        {
          "x": 78.7,
          "y": 409.0
        },
        {
          "x": 61.27,
          "y": 279.0
        },
        {
          "x": 68.42,
          "y": 279.0
        },
        {
          "x": 76.91,
          "y": 349.0
        },
        {
          "x": 33.89,
          "y": 289.0
        },
        {
          "x": 62.53,
          "y": 379.0
        },
        {
          "x": 79.43,
          "y": 379.0
        },
        {
          "x": 66.27,
          "y": 499.0
        },
        {
          "x": 38.45,
          "y": 269.0
        },
        {
          "x": 56.39,
          "y": 309.0
        },
        {
          "x": 63.75,
          "y": 309.0
        },
        {
          "x": 33.75,
          "y": 269.0
        },
        {
          "x": 64.16,
          "y": 409.0
        },
        {
          "x": 71.4,
          "y": 559.0
        },
        {
          "x": 71.85,
          "y": 279.0
        },
        {
          "x": 79.57,
          "y": 279.0
        },
        {
          "x": 90.36,
          "y": 279.0
        },
        {
          "x": 37.34,
          "y": 289.0
        },
        {
          "x": 43.94,
          "y": 249.0
        },
        {
          "x": 59.56,
          "y": 259.0
        },
        {
          "x": 32.93,
          "y": 469.0
        },
        {
          "x": 60.03,
          "y": 529.0
        },
        {
          "x": 56.27,
          "y": 469.0
        },
        {
          "x": 34.79,
          "y": 319.0
        },
        {
          "x": 39.08,
          "y": 289.0
        },
        {
          "x": 39.6,
          "y": 349.0
        },
        {
          "x": 36.8,
          "y": 309.0
        },
        {
          "x": 60.1,
          "y": 219.0
        },
        {
          "x": 63.4,
          "y": 289.0
        },
        {
          "x": 31.28,
          "y": 219.0
        },
        {
          "x": 36.1,
          "y": 369.0
        },
        {
          "x": 53.29,
          "y": 229.0
        },
        {
          "x": 59.28,
          "y": 309.0
        },
        {
          "x": 66.98,
          "y": 259.0
        },
        {
          "x": 98.11,
          "y": 249.0
        },
        {
          "x": 99.42,
          "y": 269.0
        },
        {
          "x": 98.6,
          "y": 259.0
        }
      ],
      "r": 0.2353664856158209,
      "n": 57
    },
    "ri_foggy_bottom": {
      "points": [
        {
          "x": 61.62,
          "y": 299.0
        },
        {
          "x": 22.14,
          "y": 259.0
        },
        {
          "x": 26.54,
          "y": 259.0
        },
        {
          "x": 54.92,
          "y": 259.0
        },
        {
          "x": 23.12,
          "y": 229.0
        },
        {
          "x": 15.17,
          "y": 249.0
        },
        {
          "x": 27.32,
          "y": 289.0
        },
        {
          "x": 35.34,
          "y": 299.0
        },
        {
          "x": 32.24,
          "y": 304.0
        },
        {
          "x": 34.33,
          "y": 304.0
        },
        {
          "x": 36.94,
          "y": 274.0
        },
        {
          "x": 20.3,
          "y": 319.0
        },
        {
          "x": 61.75,
          "y": 349.0
        },
        {
          "x": 93.8,
          "y": 444.0
        },
        {
          "x": 93.55,
          "y": 429.0
        },
        {
          "x": 61.69,
          "y": 314.0
        },
        {
          "x": 61.26,
          "y": 284.0
        },
        {
          "x": 64.11,
          "y": 264.0
        },
        {
          "x": 26.32,
          "y": 264.0
        },
        {
          "x": 59.49,
          "y": 394.0
        },
        {
          "x": 81.49,
          "y": 459.0
        },
        {
          "x": 78.7,
          "y": 409.0
        },
        {
          "x": 61.27,
          "y": 334.0
        },
        {
          "x": 68.42,
          "y": 294.0
        },
        {
          "x": 76.91,
          "y": 379.0
        },
        {
          "x": 33.89,
          "y": 314.0
        },
        {
          "x": 62.53,
          "y": 344.0
        },
        {
          "x": 79.43,
          "y": 399.0
        },
        {
          "x": 66.27,
          "y": 374.0
        },
        {
          "x": 38.45,
          "y": 289.0
        },
        {
          "x": 56.39,
          "y": 264.0
        },
        {
          "x": 63.75,
          "y": 339.0
        },
        {
          "x": 33.75,
          "y": 279.0
        },
        {
          "x": 64.16,
          "y": 429.0
        },
        {
          "x": 69.05,
          "y": 489.0
        },
        {
          "x": 79.57,
          "y": 349.0
        },
        {
          "x": 90.36,
          "y": 379.0
        },
        {
          "x": 37.34,
          "y": 284.0
        },
        {
          "x": 43.94,
          "y": 409.0
        },
        {
          "x": 59.56,
          "y": 304.0
        },
        {
          "x": 56.27,
          "y": 354.0
        },
        {
          "x": 34.79,
          "y": 249.0
        },
        {
          "x": 39.08,
          "y": 264.0
        },
        {
          "x": 39.6,
          "y": 284.0
        },
        {
          "x": 36.8,
          "y": 244.0
        },
        {
          "x": 60.1,
          "y": 274.0
        },
        {
          "x": 63.4,
          "y": 279.0
        },
        {
          "x": 31.28,
          "y": 259.0
        },
        {
          "x": 36.1,
          "y": 289.0
        },
        {
          "x": 53.29,
          "y": 279.0
        },
        {
          "x": 59.28,
          "y": 294.0
        },
        {
          "x": 66.98,
          "y": 269.0
        },
        {
          "x": 98.11,
          "y": 274.0
        },
        {
          "x": 99.42,
          "y": 259.0
        },
        {
          "x": 98.6,
          "y": 214.0
        }
      ],
      "r": 0.4610515002392274,
      "n": 55
    },
    "ri_national_mall": {
      "points": [
        {
          "x": 61.62,
          "y": 399.0
        },
        {
          "x": 22.14,
          "y": 249.0
        },
        {
          "x": 26.54,
          "y": 249.0
        },
        {
          "x": 54.92,
          "y": 249.0
        },
        {
          "x": 23.12,
          "y": 209.0
        },
        {
          "x": 15.17,
          "y": 209.0
        },
        {
          "x": 27.32,
          "y": 209.0
        },
        {
          "x": 35.34,
          "y": 659.0
        },
        {
          "x": 32.24,
          "y": 269.0
        },
        {
          "x": 34.33,
          "y": 269.0
        },
        {
          "x": 36.94,
          "y": 269.0
        },
        {
          "x": 20.3,
          "y": 279.0
        },
        {
          "x": 61.75,
          "y": 339.0
        },
        {
          "x": 93.8,
          "y": 440.0
        },
        {
          "x": 93.55,
          "y": 440.0
        },
        {
          "x": 61.69,
          "y": 368.0
        },
        {
          "x": 61.26,
          "y": 289.0
        },
        {
          "x": 64.11,
          "y": 289.0
        },
        {
          "x": 26.32,
          "y": 359.0
        },
        {
          "x": 59.49,
          "y": 476.0
        },
        {
          "x": 81.49,
          "y": 530.0
        },
        {
          "x": 78.7,
          "y": 539.0
        },
        {
          "x": 61.27,
          "y": 494.0
        },
        {
          "x": 68.42,
          "y": 386.0
        },
        {
          "x": 76.91,
          "y": 467.0
        },
        {
          "x": 33.89,
          "y": 339.0
        },
        {
          "x": 62.53,
          "y": 404.0
        },
        {
          "x": 79.43,
          "y": 539.0
        },
        {
          "x": 66.27,
          "y": 395.0
        },
        {
          "x": 38.45,
          "y": 289.0
        },
        {
          "x": 56.39,
          "y": 359.0
        },
        {
          "x": 63.75,
          "y": 368.0
        },
        {
          "x": 33.75,
          "y": 319.0
        },
        {
          "x": 64.16,
          "y": 476.0
        },
        {
          "x": 69.05,
          "y": 494.0
        },
        {
          "x": 71.4,
          "y": 503.0
        },
        {
          "x": 71.85,
          "y": 323.0
        },
        {
          "x": 79.57,
          "y": 339.0
        },
        {
          "x": 90.36,
          "y": 349.0
        },
        {
          "x": 37.34,
          "y": 299.0
        },
        {
          "x": 43.94,
          "y": 289.0
        },
        {
          "x": 59.56,
          "y": 479.0
        },
        {
          "x": 33.22,
          "y": 369.0
        },
        {
          "x": 32.93,
          "y": 529.0
        },
        {
          "x": 60.03,
          "y": 629.0
        },
        {
          "x": 56.27,
          "y": 534.0
        },
        {
          "x": 34.79,
          "y": 259.0
        },
        {
          "x": 39.08,
          "y": 350.0
        },
        {
          "x": 39.6,
          "y": 440.0
        },
        {
          "x": 36.8,
          "y": 279.0
        },
        {
          "x": 60.1,
          "y": 329.0
        },
        {
          "x": 63.4,
          "y": 249.0
        },
        {
          "x": 31.28,
          "y": 279.0
        },
        {
          "x": 36.1,
          "y": 269.0
        },
        {
          "x": 53.29,
          "y": 458.0
        },
        {
          "x": 59.28,
          "y": 359.0
        },
        {
          "x": 66.98,
          "y": 239.0
        },
        {
          "x": 98.11,
          "y": 239.0
        },
        {
          "x": 99.42,
          "y": 239.0
        },
        {
          "x": 98.6,
          "y": 239.0
        }
      ],
      "r": 0.2882762160660656,
      "n": 60
    }
  },
  "dow_heatmap": {
    "aka_white_house": [
      293.0,
      293.0,
      293.0,
      293.0,
      473.0,
      563.0,
      248.0
    ],
    "ri_downtown": [
      279.0,
      309.0,
      299.0,
      229.0,
      239.0,
      249.0,
      239.0
    ],
    "ri_dupont_circle": [
      289.0,
      294.0,
      319.0,
      279.0,
      259.0,
      279.0,
      259.0
    ],
    "ri_foggy_bottom": [
      271.5,
      289.0,
      289.0,
      264.0,
      274.0,
      264.0,
      259.0
    ],
    "ri_national_mall": [
      314.0,
      349.0,
      349.0,
      269.0,
      259.0,
      264.0,
      264.0
    ]
  },
  "flatness_bars": [
    {
      "property": "aka_white_house",
      "display": "AKA White House",
      "flatness_pct": 61.0,
      "is_reference": true
    },
    {
      "property": "ri_downtown",
      "display": "Residence Inn DC / Downtown",
      "flatness_pct": 22.692307692307693,
      "is_reference": false
    },
    {
      "property": "ri_dupont_circle",
      "display": "Residence Inn DC / Dupont Circle",
      "flatness_pct": 24.67105263157895,
      "is_reference": false
    },
    {
      "property": "ri_foggy_bottom",
      "display": "Residence Inn DC Foggy Bottom",
      "flatness_pct": 21.80094786729858,
      "is_reference": false
    },
    {
      "property": "ri_national_mall",
      "display": "Residence Inn DC National Mall",
      "flatness_pct": 28.77906976744186,
      "is_reference": false
    }
  ],
  "compset_rate_lines_by_quarter": {
    "Q1": {
      "start": "2026-05-20",
      "end": "2026-08-19",
      "observation": "Summer demand window",
      "lines": {
        "aka_white_house": [
          {
            "arrival_date": "2026-05-20",
            "rate_usd": 716.0
          },
          {
            "arrival_date": "2026-05-21",
            "rate_usd": 716.0
          },
          {
            "arrival_date": "2026-05-25",
            "rate_usd": 203.0
          },
          {
            "arrival_date": "2026-05-26",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-05-27",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-05-28",
            "rate_usd": 248.0
          },
          {
            "arrival_date": "2026-05-29",
            "rate_usd": 248.0
          },
          {
            "arrival_date": "2026-05-30",
            "rate_usd": 248.0
          },
          {
            "arrival_date": "2026-05-31",
            "rate_usd": 248.0
          },
          {
            "arrival_date": "2026-06-01",
            "rate_usd": 473.0
          },
          {
            "arrival_date": "2026-06-03",
            "rate_usd": 621.0
          },
          {
            "arrival_date": "2026-06-04",
            "rate_usd": 302.0
          },
          {
            "arrival_date": "2026-06-05",
            "rate_usd": 230.0
          },
          {
            "arrival_date": "2026-06-06",
            "rate_usd": 230.0
          },
          {
            "arrival_date": "2026-06-07",
            "rate_usd": 230.0
          },
          {
            "arrival_date": "2026-06-08",
            "rate_usd": 446.0
          },
          {
            "arrival_date": "2026-06-09",
            "rate_usd": 572.0
          },
          {
            "arrival_date": "2026-06-10",
            "rate_usd": 500.0
          },
          {
            "arrival_date": "2026-06-11",
            "rate_usd": 473.0
          },
          {
            "arrival_date": "2026-06-12",
            "rate_usd": 473.0
          },
          {
            "arrival_date": "2026-06-13",
            "rate_usd": 653.0
          },
          {
            "arrival_date": "2026-06-14",
            "rate_usd": 716.0
          },
          {
            "arrival_date": "2026-06-15",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-06-16",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-06-17",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-06-18",
            "rate_usd": 230.0
          },
          {
            "arrival_date": "2026-06-21",
            "rate_usd": 203.0
          },
          {
            "arrival_date": "2026-06-22",
            "rate_usd": 383.0
          },
          {
            "arrival_date": "2026-06-23",
            "rate_usd": 446.0
          },
          {
            "arrival_date": "2026-06-24",
            "rate_usd": 446.0
          },
          {
            "arrival_date": "2026-06-25",
            "rate_usd": 446.0
          },
          {
            "arrival_date": "2026-06-26",
            "rate_usd": 383.0
          },
          {
            "arrival_date": "2026-06-27",
            "rate_usd": 383.0
          },
          {
            "arrival_date": "2026-06-28",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-06-29",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-06-30",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-07-01",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-07-02",
            "rate_usd": 383.0
          },
          {
            "arrival_date": "2026-07-03",
            "rate_usd": 1391.0
          },
          {
            "arrival_date": "2026-07-04",
            "rate_usd": 1391.0
          },
          {
            "arrival_date": "2026-07-05",
            "rate_usd": 383.0
          },
          {
            "arrival_date": "2026-07-06",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-07-07",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-07-08",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-07-09",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-07-12",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-07-13",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-07-14",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-07-15",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-07-16",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-07-19",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-07-20",
            "rate_usd": 302.0
          },
          {
            "arrival_date": "2026-07-21",
            "rate_usd": 302.0
          },
          {
            "arrival_date": "2026-07-22",
            "rate_usd": 302.0
          },
          {
            "arrival_date": "2026-07-23",
            "rate_usd": 302.0
          },
          {
            "arrival_date": "2026-07-26",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-07-29",
            "rate_usd": 230.0
          },
          {
            "arrival_date": "2026-07-30",
            "rate_usd": 230.0
          },
          {
            "arrival_date": "2026-08-02",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-08-03",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-08-06",
            "rate_usd": 248.0
          },
          {
            "arrival_date": "2026-08-09",
            "rate_usd": 185.0
          },
          {
            "arrival_date": "2026-08-10",
            "rate_usd": 185.0
          },
          {
            "arrival_date": "2026-08-11",
            "rate_usd": 185.0
          },
          {
            "arrival_date": "2026-08-12",
            "rate_usd": 185.0
          },
          {
            "arrival_date": "2026-08-13",
            "rate_usd": 185.0
          },
          {
            "arrival_date": "2026-08-16",
            "rate_usd": 185.0
          },
          {
            "arrival_date": "2026-08-17",
            "rate_usd": 185.0
          },
          {
            "arrival_date": "2026-08-18",
            "rate_usd": 185.0
          },
          {
            "arrival_date": "2026-08-19",
            "rate_usd": 185.0
          }
        ],
        "ri_downtown": [
          {
            "arrival_date": "2026-05-20",
            "rate_usd": 429.0
          },
          {
            "arrival_date": "2026-05-21",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-05-24",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-05-25",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-05-26",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-06-03",
            "rate_usd": 549.0
          },
          {
            "arrival_date": "2026-06-04",
            "rate_usd": 419.0
          },
          {
            "arrival_date": "2026-06-05",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-06-06",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-06-07",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-06-11",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-06-12",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2026-06-14",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-06-15",
            "rate_usd": 509.0
          },
          {
            "arrival_date": "2026-06-16",
            "rate_usd": 509.0
          },
          {
            "arrival_date": "2026-06-17",
            "rate_usd": 479.0
          },
          {
            "arrival_date": "2026-06-24",
            "rate_usd": 679.0
          },
          {
            "arrival_date": "2026-06-25",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-06-26",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-07-05",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-07-06",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-07-07",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-07-08",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-07-09",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-07-10",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-07-11",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-07-12",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-07-13",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-07-14",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-07-15",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-07-16",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-07-17",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-07-18",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-07-19",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-07-20",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-07-21",
            "rate_usd": 459.0
          },
          {
            "arrival_date": "2026-07-24",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-07-25",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-07-26",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-07-27",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-07-28",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-07-29",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-08-01",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-08-02",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-03",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-08-04",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-08-05",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-08-06",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-08-07",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-08",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-09",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-08-10",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-11",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-08-12",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-08-13",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-08-14",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-08-15",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-08-16",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-08-17",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-08-18",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-08-19",
            "rate_usd": 239.0
          }
        ],
        "ri_dupont_circle": [
          {
            "arrival_date": "2026-05-20",
            "rate_usd": 389.0
          },
          {
            "arrival_date": "2026-05-21",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-05-22",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-05-23",
            "rate_usd": 304.0
          },
          {
            "arrival_date": "2026-05-24",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-05-25",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-05-26",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-05-27",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-05-28",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-05-29",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-05-30",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-05-31",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-06-01",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-06-02",
            "rate_usd": 429.0
          },
          {
            "arrival_date": "2026-06-03",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-06-04",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-06-05",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-06-06",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-06-07",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-06-08",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-06-10",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-06-11",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-06-12",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-06-13",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-06-14",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-06-15",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2026-06-16",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2026-06-17",
            "rate_usd": 499.0
          },
          {
            "arrival_date": "2026-06-18",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-06-19",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-06-20",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-06-21",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-06-22",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-06-24",
            "rate_usd": 559.0
          },
          {
            "arrival_date": "2026-06-25",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-06-26",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-06-27",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-06-28",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-06-29",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-06-30",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-07-02",
            "rate_usd": 469.0
          },
          {
            "arrival_date": "2026-07-03",
            "rate_usd": 529.0
          },
          {
            "arrival_date": "2026-07-05",
            "rate_usd": 469.0
          },
          {
            "arrival_date": "2026-07-06",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-07-07",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-07-08",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-07-09",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-07-10",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-07-11",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-07-12",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-07-13",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2026-07-14",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-07-15",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-07-16",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-07-17",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-07-18",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-07-19",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-07-20",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-07-21",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-07-22",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-07-23",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-07-24",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-07-25",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-07-26",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-07-27",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-07-28",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-07-29",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-07-30",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-07-31",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-08-01",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-08-02",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-03",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-08-04",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-08-05",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-08-06",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-08-07",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2026-08-08",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-08-09",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-08-10",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-11",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-08-12",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-08-13",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-08-14",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-08-15",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-08-16",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-08-17",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-08-18",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-08-19",
            "rate_usd": 319.0
          }
        ],
        "ri_foggy_bottom": [
          {
            "arrival_date": "2026-05-20",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-05-21",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-05-22",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-05-23",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-05-24",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-05-25",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-05-26",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-05-27",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-05-28",
            "rate_usd": 304.0
          },
          {
            "arrival_date": "2026-05-29",
            "rate_usd": 304.0
          },
          {
            "arrival_date": "2026-05-30",
            "rate_usd": 274.0
          },
          {
            "arrival_date": "2026-05-31",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-06-01",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-06-02",
            "rate_usd": 444.0
          },
          {
            "arrival_date": "2026-06-03",
            "rate_usd": 429.0
          },
          {
            "arrival_date": "2026-06-04",
            "rate_usd": 314.0
          },
          {
            "arrival_date": "2026-06-05",
            "rate_usd": 284.0
          },
          {
            "arrival_date": "2026-06-06",
            "rate_usd": 264.0
          },
          {
            "arrival_date": "2026-06-07",
            "rate_usd": 264.0
          },
          {
            "arrival_date": "2026-06-08",
            "rate_usd": 394.0
          },
          {
            "arrival_date": "2026-06-09",
            "rate_usd": 459.0
          },
          {
            "arrival_date": "2026-06-10",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-06-11",
            "rate_usd": 334.0
          },
          {
            "arrival_date": "2026-06-12",
            "rate_usd": 294.0
          },
          {
            "arrival_date": "2026-06-13",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2026-06-14",
            "rate_usd": 314.0
          },
          {
            "arrival_date": "2026-06-15",
            "rate_usd": 344.0
          },
          {
            "arrival_date": "2026-06-16",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2026-06-17",
            "rate_usd": 374.0
          },
          {
            "arrival_date": "2026-06-18",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-06-19",
            "rate_usd": 264.0
          },
          {
            "arrival_date": "2026-06-20",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-06-21",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-06-22",
            "rate_usd": 429.0
          },
          {
            "arrival_date": "2026-06-23",
            "rate_usd": 489.0
          },
          {
            "arrival_date": "2026-06-26",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-06-27",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2026-06-28",
            "rate_usd": 284.0
          },
          {
            "arrival_date": "2026-06-29",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-06-30",
            "rate_usd": 304.0
          },
          {
            "arrival_date": "2026-07-05",
            "rate_usd": 354.0
          },
          {
            "arrival_date": "2026-07-06",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-07-07",
            "rate_usd": 264.0
          },
          {
            "arrival_date": "2026-07-08",
            "rate_usd": 284.0
          },
          {
            "arrival_date": "2026-07-09",
            "rate_usd": 244.0
          },
          {
            "arrival_date": "2026-07-10",
            "rate_usd": 274.0
          },
          {
            "arrival_date": "2026-07-11",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-07-12",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-07-13",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-07-14",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-07-15",
            "rate_usd": 294.0
          },
          {
            "arrival_date": "2026-07-16",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-07-17",
            "rate_usd": 274.0
          },
          {
            "arrival_date": "2026-07-18",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-07-19",
            "rate_usd": 214.0
          },
          {
            "arrival_date": "2026-07-20",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-07-21",
            "rate_usd": 294.0
          },
          {
            "arrival_date": "2026-07-22",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-07-23",
            "rate_usd": 264.0
          },
          {
            "arrival_date": "2026-07-24",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-07-25",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-07-26",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-07-27",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-07-28",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-07-29",
            "rate_usd": 264.0
          },
          {
            "arrival_date": "2026-07-30",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-07-31",
            "rate_usd": 264.0
          },
          {
            "arrival_date": "2026-08-01",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-08-02",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-03",
            "rate_usd": 194.0
          },
          {
            "arrival_date": "2026-08-04",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-08-05",
            "rate_usd": 244.0
          },
          {
            "arrival_date": "2026-08-06",
            "rate_usd": 204.0
          },
          {
            "arrival_date": "2026-08-07",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-08-08",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-08-09",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-10",
            "rate_usd": 194.0
          },
          {
            "arrival_date": "2026-08-11",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-12",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-08-13",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-08-14",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-15",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-16",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-17",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-08-18",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-08-19",
            "rate_usd": 259.0
          }
        ],
        "ri_national_mall": [
          {
            "arrival_date": "2026-05-20",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2026-05-21",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-05-22",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-05-23",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-05-24",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-05-25",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-05-26",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-05-27",
            "rate_usd": 659.0
          },
          {
            "arrival_date": "2026-05-28",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-05-29",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-05-30",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-05-31",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-06-01",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-06-02",
            "rate_usd": 440.0
          },
          {
            "arrival_date": "2026-06-03",
            "rate_usd": 440.0
          },
          {
            "arrival_date": "2026-06-04",
            "rate_usd": 368.0
          },
          {
            "arrival_date": "2026-06-05",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-06-06",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-06-07",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-06-08",
            "rate_usd": 476.0
          },
          {
            "arrival_date": "2026-06-09",
            "rate_usd": 530.0
          },
          {
            "arrival_date": "2026-06-10",
            "rate_usd": 539.0
          },
          {
            "arrival_date": "2026-06-11",
            "rate_usd": 494.0
          },
          {
            "arrival_date": "2026-06-12",
            "rate_usd": 386.0
          },
          {
            "arrival_date": "2026-06-13",
            "rate_usd": 467.0
          },
          {
            "arrival_date": "2026-06-14",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-06-15",
            "rate_usd": 404.0
          },
          {
            "arrival_date": "2026-06-16",
            "rate_usd": 539.0
          },
          {
            "arrival_date": "2026-06-17",
            "rate_usd": 395.0
          },
          {
            "arrival_date": "2026-06-18",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-06-19",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-06-20",
            "rate_usd": 368.0
          },
          {
            "arrival_date": "2026-06-21",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-06-22",
            "rate_usd": 476.0
          },
          {
            "arrival_date": "2026-06-23",
            "rate_usd": 494.0
          },
          {
            "arrival_date": "2026-06-24",
            "rate_usd": 503.0
          },
          {
            "arrival_date": "2026-06-25",
            "rate_usd": 323.0
          },
          {
            "arrival_date": "2026-06-26",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-06-27",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-06-28",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-06-29",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-06-30",
            "rate_usd": 479.0
          },
          {
            "arrival_date": "2026-07-01",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2026-07-02",
            "rate_usd": 529.0
          },
          {
            "arrival_date": "2026-07-03",
            "rate_usd": 629.0
          },
          {
            "arrival_date": "2026-07-05",
            "rate_usd": 534.0
          },
          {
            "arrival_date": "2026-07-06",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-07-07",
            "rate_usd": 350.0
          },
          {
            "arrival_date": "2026-07-08",
            "rate_usd": 440.0
          },
          {
            "arrival_date": "2026-07-09",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-07-10",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-07-11",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-07-12",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-07-13",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-07-14",
            "rate_usd": 458.0
          },
          {
            "arrival_date": "2026-07-15",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-07-16",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-07-17",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-07-18",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-07-19",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-07-20",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-07-21",
            "rate_usd": 278.0
          },
          {
            "arrival_date": "2026-07-22",
            "rate_usd": 278.0
          },
          {
            "arrival_date": "2026-07-23",
            "rate_usd": 278.0
          },
          {
            "arrival_date": "2026-07-24",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-07-25",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-07-26",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-07-27",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-07-28",
            "rate_usd": 386.0
          },
          {
            "arrival_date": "2026-07-29",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-07-30",
            "rate_usd": 233.0
          },
          {
            "arrival_date": "2026-07-31",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-08-01",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-08-02",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-08-03",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-08-04",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-08-05",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-08-06",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-08-07",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-08-08",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-08-09",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-08-10",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-08-11",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-08-12",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-08-13",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-08-14",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-08-15",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-08-16",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-08-17",
            "rate_usd": 467.0
          },
          {
            "arrival_date": "2026-08-18",
            "rate_usd": 413.0
          },
          {
            "arrival_date": "2026-08-19",
            "rate_usd": 349.0
          }
        ]
      }
    },
    "Q2": {
      "start": "2026-08-20",
      "end": "2026-11-18",
      "observation": "Fall shoulder season",
      "lines": {
        "aka_white_house": [
          {
            "arrival_date": "2026-08-20",
            "rate_usd": 185.0
          },
          {
            "arrival_date": "2026-08-21",
            "rate_usd": 473.0
          },
          {
            "arrival_date": "2026-08-22",
            "rate_usd": 473.0
          },
          {
            "arrival_date": "2026-08-23",
            "rate_usd": 383.0
          },
          {
            "arrival_date": "2026-08-24",
            "rate_usd": 167.0
          },
          {
            "arrival_date": "2026-08-25",
            "rate_usd": 167.0
          },
          {
            "arrival_date": "2026-08-26",
            "rate_usd": 167.0
          },
          {
            "arrival_date": "2026-08-27",
            "rate_usd": 167.0
          },
          {
            "arrival_date": "2026-08-30",
            "rate_usd": 167.0
          },
          {
            "arrival_date": "2026-08-31",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-09-01",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-09-02",
            "rate_usd": 167.0
          },
          {
            "arrival_date": "2026-09-03",
            "rate_usd": 167.0
          },
          {
            "arrival_date": "2026-09-07",
            "rate_usd": 167.0
          },
          {
            "arrival_date": "2026-09-08",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-09",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-10",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-13",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-14",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-15",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-16",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-17",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-20",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-21",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-22",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-23",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-24",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-27",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-28",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-29",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-09-30",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2026-10-01",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-04",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-05",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-06",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-07",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-08",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-12",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-13",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-14",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-15",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-18",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-19",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-20",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-21",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-22",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-25",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-26",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-27",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-28",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-10-29",
            "rate_usd": 320.0
          },
          {
            "arrival_date": "2026-11-01",
            "rate_usd": 203.0
          },
          {
            "arrival_date": "2026-11-02",
            "rate_usd": 203.0
          },
          {
            "arrival_date": "2026-11-03",
            "rate_usd": 203.0
          },
          {
            "arrival_date": "2026-11-04",
            "rate_usd": 203.0
          },
          {
            "arrival_date": "2026-11-05",
            "rate_usd": 203.0
          },
          {
            "arrival_date": "2026-11-08",
            "rate_usd": 203.0
          },
          {
            "arrival_date": "2026-11-09",
            "rate_usd": 203.0
          },
          {
            "arrival_date": "2026-11-10",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-11-11",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-11-12",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-11-15",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-11-16",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-11-17",
            "rate_usd": 293.0
          },
          {
            "arrival_date": "2026-11-18",
            "rate_usd": 176.0
          }
        ],
        "ri_downtown": [
          {
            "arrival_date": "2026-08-20",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-08-21",
            "rate_usd": 469.0
          },
          {
            "arrival_date": "2026-08-22",
            "rate_usd": 469.0
          },
          {
            "arrival_date": "2026-08-23",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-08-24",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-08-25",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-08-26",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-08-27",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-08-28",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-08-29",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-08-30",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-31",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-09-01",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-09-02",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-09-03",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-09-04",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-09-05",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-09-06",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-09-07",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-09-10",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-09-11",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-09-12",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-09-13",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-09-20",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-09-21",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-09-25",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-09-26",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-09-27",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-09-28",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-09-29",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-09-30",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-10-01",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-10-02",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-10-03",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-10-04",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-10-05",
            "rate_usd": 429.0
          },
          {
            "arrival_date": "2026-10-06",
            "rate_usd": 449.0
          },
          {
            "arrival_date": "2026-10-07",
            "rate_usd": 469.0
          },
          {
            "arrival_date": "2026-10-08",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-10-10",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2026-10-11",
            "rate_usd": 509.0
          },
          {
            "arrival_date": "2026-10-12",
            "rate_usd": 649.0
          },
          {
            "arrival_date": "2026-10-15",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2026-10-16",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2026-10-17",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-10-18",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-10-19",
            "rate_usd": 419.0
          },
          {
            "arrival_date": "2026-10-20",
            "rate_usd": 459.0
          },
          {
            "arrival_date": "2026-10-21",
            "rate_usd": 489.0
          },
          {
            "arrival_date": "2026-10-22",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2026-10-23",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-10-24",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-10-25",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-10-26",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-10-27",
            "rate_usd": 419.0
          },
          {
            "arrival_date": "2026-10-28",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-10-29",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-10-30",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-10-31",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-11-01",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-11-02",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-11-03",
            "rate_usd": 389.0
          },
          {
            "arrival_date": "2026-11-04",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2026-11-05",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-11-06",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-11-07",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-11-08",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-11-09",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-11-10",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-11-11",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-11-13",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-11-14",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2026-11-15",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-11-16",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-11-17",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-11-18",
            "rate_usd": 409.0
          }
        ],
        "ri_dupont_circle": [
          {
            "arrival_date": "2026-08-20",
            "rate_usd": 529.0
          },
          {
            "arrival_date": "2026-08-22",
            "rate_usd": 529.0
          },
          {
            "arrival_date": "2026-08-23",
            "rate_usd": 499.0
          },
          {
            "arrival_date": "2026-08-24",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-08-25",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-08-26",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-08-27",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-08-28",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-08-29",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-08-30",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-08-31",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-09-01",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-09-02",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-09-03",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-09-04",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-09-05",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-09-06",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-09-07",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-09-08",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-09-09",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-09-10",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-09-11",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-09-12",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-09-13",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-09-14",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-09-16",
            "rate_usd": 499.0
          },
          {
            "arrival_date": "2026-09-17",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-09-18",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-09-19",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-09-20",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-09-21",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-09-22",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-09-23",
            "rate_usd": 419.0
          },
          {
            "arrival_date": "2026-09-24",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2026-09-25",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-09-26",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-09-27",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-09-28",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-09-29",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-09-30",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-10-01",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-10-02",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-10-03",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-10-04",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-10-05",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-10-06",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-10-07",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2026-10-08",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-10-09",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-10-10",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-10-11",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-10-12",
            "rate_usd": 529.0
          },
          {
            "arrival_date": "2026-10-13",
            "rate_usd": 559.0
          },
          {
            "arrival_date": "2026-10-14",
            "rate_usd": 469.0
          },
          {
            "arrival_date": "2026-10-15",
            "rate_usd": 419.0
          },
          {
            "arrival_date": "2026-10-16",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-10-17",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-10-18",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-10-19",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-10-20",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2026-10-21",
            "rate_usd": 429.0
          },
          {
            "arrival_date": "2026-10-22",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-10-23",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-10-24",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-10-25",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-10-26",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-10-27",
            "rate_usd": 419.0
          },
          {
            "arrival_date": "2026-10-28",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2026-10-29",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-10-30",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-10-31",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-11-01",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-11-02",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-11-03",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-11-04",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-11-05",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-11-06",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-11-07",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-11-08",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-11-09",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-11-10",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-11-11",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-11-12",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-11-13",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-11-14",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2026-11-15",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-11-16",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-11-17",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-11-18",
            "rate_usd": 389.0
          }
        ],
        "ri_foggy_bottom": [
          {
            "arrival_date": "2026-08-20",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2026-08-21",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-08-22",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-08-23",
            "rate_usd": 334.0
          },
          {
            "arrival_date": "2026-08-24",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-08-25",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-08-26",
            "rate_usd": 204.0
          },
          {
            "arrival_date": "2026-08-27",
            "rate_usd": 204.0
          },
          {
            "arrival_date": "2026-08-28",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-08-29",
            "rate_usd": 234.0
          },
          {
            "arrival_date": "2026-08-30",
            "rate_usd": 224.0
          },
          {
            "arrival_date": "2026-08-31",
            "rate_usd": 194.0
          },
          {
            "arrival_date": "2026-09-01",
            "rate_usd": 214.0
          },
          {
            "arrival_date": "2026-09-02",
            "rate_usd": 224.0
          },
          {
            "arrival_date": "2026-09-03",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-09-04",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-09-05",
            "rate_usd": 234.0
          },
          {
            "arrival_date": "2026-09-06",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-09-07",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-09-08",
            "rate_usd": 264.0
          },
          {
            "arrival_date": "2026-09-09",
            "rate_usd": 274.0
          },
          {
            "arrival_date": "2026-09-10",
            "rate_usd": 244.0
          },
          {
            "arrival_date": "2026-09-11",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-09-12",
            "rate_usd": 234.0
          },
          {
            "arrival_date": "2026-09-13",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-09-14",
            "rate_usd": 334.0
          },
          {
            "arrival_date": "2026-09-15",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-09-16",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-09-17",
            "rate_usd": 294.0
          },
          {
            "arrival_date": "2026-09-18",
            "rate_usd": 264.0
          },
          {
            "arrival_date": "2026-09-19",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-09-20",
            "rate_usd": 264.0
          },
          {
            "arrival_date": "2026-09-21",
            "rate_usd": 284.0
          },
          {
            "arrival_date": "2026-09-22",
            "rate_usd": 334.0
          },
          {
            "arrival_date": "2026-09-23",
            "rate_usd": 364.0
          },
          {
            "arrival_date": "2026-09-24",
            "rate_usd": 324.0
          },
          {
            "arrival_date": "2026-09-25",
            "rate_usd": 294.0
          },
          {
            "arrival_date": "2026-09-26",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-09-27",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-09-28",
            "rate_usd": 324.0
          },
          {
            "arrival_date": "2026-09-29",
            "rate_usd": 334.0
          },
          {
            "arrival_date": "2026-09-30",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-10-01",
            "rate_usd": 294.0
          },
          {
            "arrival_date": "2026-10-02",
            "rate_usd": 294.0
          },
          {
            "arrival_date": "2026-10-03",
            "rate_usd": 294.0
          },
          {
            "arrival_date": "2026-10-04",
            "rate_usd": 294.0
          },
          {
            "arrival_date": "2026-10-05",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-10-06",
            "rate_usd": 389.0
          },
          {
            "arrival_date": "2026-10-07",
            "rate_usd": 344.0
          },
          {
            "arrival_date": "2026-10-08",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-10-09",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-10-10",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-10-11",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2026-10-12",
            "rate_usd": 439.0
          },
          {
            "arrival_date": "2026-10-13",
            "rate_usd": 499.0
          },
          {
            "arrival_date": "2026-10-14",
            "rate_usd": 449.0
          },
          {
            "arrival_date": "2026-10-15",
            "rate_usd": 334.0
          },
          {
            "arrival_date": "2026-10-16",
            "rate_usd": 354.0
          },
          {
            "arrival_date": "2026-10-17",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-10-18",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-10-19",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-10-20",
            "rate_usd": 374.0
          },
          {
            "arrival_date": "2026-10-21",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2026-10-22",
            "rate_usd": 334.0
          },
          {
            "arrival_date": "2026-10-23",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-10-24",
            "rate_usd": 364.0
          },
          {
            "arrival_date": "2026-10-25",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-10-26",
            "rate_usd": 304.0
          },
          {
            "arrival_date": "2026-10-27",
            "rate_usd": 354.0
          },
          {
            "arrival_date": "2026-10-28",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-10-29",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-10-30",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-10-31",
            "rate_usd": 264.0
          },
          {
            "arrival_date": "2026-11-01",
            "rate_usd": 274.0
          },
          {
            "arrival_date": "2026-11-02",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-11-03",
            "rate_usd": 344.0
          },
          {
            "arrival_date": "2026-11-04",
            "rate_usd": 294.0
          },
          {
            "arrival_date": "2026-11-05",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-11-06",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-11-07",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-11-08",
            "rate_usd": 254.0
          },
          {
            "arrival_date": "2026-11-09",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-11-10",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-11-11",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-11-12",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-11-13",
            "rate_usd": 344.0
          },
          {
            "arrival_date": "2026-11-14",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-11-15",
            "rate_usd": 354.0
          },
          {
            "arrival_date": "2026-11-16",
            "rate_usd": 354.0
          },
          {
            "arrival_date": "2026-11-17",
            "rate_usd": 344.0
          },
          {
            "arrival_date": "2026-11-18",
            "rate_usd": 319.0
          }
        ],
        "ri_national_mall": [
          {
            "arrival_date": "2026-08-20",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-08-21",
            "rate_usd": 512.0
          },
          {
            "arrival_date": "2026-08-22",
            "rate_usd": 512.0
          },
          {
            "arrival_date": "2026-08-23",
            "rate_usd": 512.0
          },
          {
            "arrival_date": "2026-08-24",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-08-25",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-08-26",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-08-27",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-28",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-08-29",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-08-30",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-08-31",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-09-01",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-09-02",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-09-03",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-09-04",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-09-05",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-09-06",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-09-07",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-09-08",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-09-09",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-09-10",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-09-11",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-09-12",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-09-13",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-09-14",
            "rate_usd": 458.0
          },
          {
            "arrival_date": "2026-09-15",
            "rate_usd": 485.0
          },
          {
            "arrival_date": "2026-09-16",
            "rate_usd": 485.0
          },
          {
            "arrival_date": "2026-09-17",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-09-18",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-09-19",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-09-20",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-09-21",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-09-22",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-09-23",
            "rate_usd": 368.0
          },
          {
            "arrival_date": "2026-09-24",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-09-25",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-09-26",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-09-27",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-09-28",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-09-29",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-09-30",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-10-01",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-10-02",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-10-03",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-10-04",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-10-05",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-10-06",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-10-07",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-10-08",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-10-09",
            "rate_usd": 395.0
          },
          {
            "arrival_date": "2026-10-10",
            "rate_usd": 395.0
          },
          {
            "arrival_date": "2026-10-11",
            "rate_usd": 395.0
          },
          {
            "arrival_date": "2026-10-12",
            "rate_usd": 395.0
          },
          {
            "arrival_date": "2026-10-13",
            "rate_usd": 395.0
          },
          {
            "arrival_date": "2026-10-14",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-10-15",
            "rate_usd": 323.0
          },
          {
            "arrival_date": "2026-10-16",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-10-17",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-10-18",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-10-19",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-10-20",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2026-10-21",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-10-22",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-10-23",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-10-24",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-10-25",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-10-26",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-10-27",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-10-28",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-10-29",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-10-30",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-10-31",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-11-01",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-11-02",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-11-03",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-11-04",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-11-05",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-11-06",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-11-07",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-11-08",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-11-09",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-11-10",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2026-11-11",
            "rate_usd": 386.0
          },
          {
            "arrival_date": "2026-11-12",
            "rate_usd": 386.0
          },
          {
            "arrival_date": "2026-11-13",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-11-14",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2026-11-15",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-11-16",
            "rate_usd": 386.0
          },
          {
            "arrival_date": "2026-11-17",
            "rate_usd": 386.0
          },
          {
            "arrival_date": "2026-11-18",
            "rate_usd": 386.0
          }
        ]
      }
    },
    "Q3": {
      "start": "2026-11-19",
      "end": "2027-02-17",
      "observation": "Winter / holiday season",
      "lines": {
        "aka_white_house": [
          {
            "arrival_date": "2026-11-19",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-11-22",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-11-23",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-11-24",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-11-25",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-11-29",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-11-30",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-01",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-02",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-03",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-06",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-07",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-08",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-09",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-10",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-13",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-14",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-15",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-16",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-17",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-20",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-21",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-22",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-23",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-27",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-28",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-29",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2026-12-30",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-03",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-04",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-05",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-06",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-07",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-10",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-11",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-12",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-13",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-14",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-18",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-19",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-20",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-21",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-24",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-25",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-26",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-27",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-28",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-01-31",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-01",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-02",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-03",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-04",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-07",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-08",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-09",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-10",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-11",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-15",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-16",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-17",
            "rate_usd": 176.0
          }
        ],
        "ri_downtown": [
          {
            "arrival_date": "2026-11-19",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-11-20",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-11-21",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-11-22",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-11-23",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-11-24",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-11-25",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-11-26",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-11-27",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-11-28",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-11-29",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-11-30",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-12-01",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-12-02",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-12-03",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-12-04",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-12-05",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-12-06",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-12-07",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-12-08",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2026-12-09",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-12-10",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-12-11",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-12",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-13",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-14",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-15",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-16",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-17",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-18",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-19",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-20",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-21",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-22",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-23",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-24",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-25",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-26",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-27",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-28",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-29",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-30",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-12-31",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-01",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2027-01-02",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2027-01-03",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-04",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-05",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-06",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-07",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2027-01-08",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2027-01-09",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2027-01-10",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-11",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-01-12",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-01-13",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-01-14",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2027-01-15",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2027-01-16",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2027-01-17",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2027-01-18",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2027-01-19",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-01-20",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-01-21",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-01-22",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2027-01-23",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2027-01-24",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2027-01-25",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2027-01-26",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2027-01-27",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2027-01-28",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2027-01-29",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2027-01-30",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2027-01-31",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2027-02-01",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-02-02",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-02-03",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-02-04",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2027-02-05",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2027-02-06",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2027-02-07",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2027-02-08",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-02-09",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2027-02-10",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-02-11",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-02-12",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2027-02-13",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2027-02-14",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-02-15",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2027-02-16",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2027-02-17",
            "rate_usd": 179.0
          }
        ],
        "ri_dupont_circle": [
          {
            "arrival_date": "2026-11-19",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-11-20",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-11-21",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-11-22",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-11-23",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-11-24",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-11-25",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-11-26",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-11-27",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-11-28",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-11-29",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-11-30",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-12-01",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-12-02",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-12-03",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-12-04",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-12-05",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-12-06",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-12-07",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-12-08",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2026-12-09",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2026-12-10",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-12-11",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-12-12",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-12-13",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-14",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-15",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-16",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-12-17",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-18",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-19",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-12-20",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-21",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-22",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-23",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-24",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-25",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-26",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-12-27",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-28",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-29",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-30",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-31",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-01",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-02",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-01-03",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-01-04",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-05",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-06",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-01-07",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2027-01-08",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-09",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-01-10",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-01-11",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-01-12",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-01-13",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2027-01-14",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-15",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-16",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-01-17",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-18",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2027-01-19",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-01-20",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-01-21",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-01-22",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-01-23",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2027-01-24",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2027-01-25",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-01-26",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2027-01-27",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2027-01-28",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2027-01-29",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-01-30",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2027-01-31",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-02-01",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-02-02",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-02-03",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2027-02-04",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-02-05",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-02-06",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-02-07",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-02-08",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-02-09",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-02-10",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2027-02-11",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-02-12",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2027-02-13",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2027-02-14",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2027-02-15",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-02-16",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-02-17",
            "rate_usd": 219.0
          }
        ],
        "ri_foggy_bottom": [
          {
            "arrival_date": "2026-11-19",
            "rate_usd": 234.0
          },
          {
            "arrival_date": "2026-11-20",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-11-21",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-11-22",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-11-23",
            "rate_usd": 164.0
          },
          {
            "arrival_date": "2026-11-24",
            "rate_usd": 159.0
          },
          {
            "arrival_date": "2026-11-25",
            "rate_usd": 164.0
          },
          {
            "arrival_date": "2026-11-26",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-11-27",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-11-28",
            "rate_usd": 224.0
          },
          {
            "arrival_date": "2026-11-29",
            "rate_usd": 224.0
          },
          {
            "arrival_date": "2026-11-30",
            "rate_usd": 224.0
          },
          {
            "arrival_date": "2026-12-01",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-12-02",
            "rate_usd": 264.0
          },
          {
            "arrival_date": "2026-12-03",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2026-12-04",
            "rate_usd": 314.0
          },
          {
            "arrival_date": "2026-12-05",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2026-12-06",
            "rate_usd": 254.0
          },
          {
            "arrival_date": "2026-12-07",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-12-08",
            "rate_usd": 284.0
          },
          {
            "arrival_date": "2026-12-09",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2026-12-10",
            "rate_usd": 244.0
          },
          {
            "arrival_date": "2026-12-11",
            "rate_usd": 254.0
          },
          {
            "arrival_date": "2026-12-12",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2026-12-13",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2026-12-14",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-12-15",
            "rate_usd": 224.0
          },
          {
            "arrival_date": "2026-12-16",
            "rate_usd": 234.0
          },
          {
            "arrival_date": "2026-12-17",
            "rate_usd": 214.0
          },
          {
            "arrival_date": "2026-12-18",
            "rate_usd": 244.0
          },
          {
            "arrival_date": "2026-12-19",
            "rate_usd": 244.0
          },
          {
            "arrival_date": "2026-12-20",
            "rate_usd": 214.0
          },
          {
            "arrival_date": "2026-12-21",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-12-22",
            "rate_usd": 164.0
          },
          {
            "arrival_date": "2026-12-23",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-12-24",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-12-25",
            "rate_usd": 214.0
          },
          {
            "arrival_date": "2026-12-26",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-12-27",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-12-28",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-12-29",
            "rate_usd": 164.0
          },
          {
            "arrival_date": "2026-12-30",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-12-31",
            "rate_usd": 219.0
          }
        ],
        "ri_national_mall": [
          {
            "arrival_date": "2026-11-19",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-11-20",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-11-21",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-11-22",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-11-23",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-11-24",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-11-25",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-11-26",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-11-27",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-11-28",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-11-29",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-11-30",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2026-12-01",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2026-12-02",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-12-03",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-04",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-12-05",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-12-06",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-12-07",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-08",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2026-12-09",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2026-12-10",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-11",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-12",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-13",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-12-14",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-12-15",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-12-16",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2026-12-17",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-12-18",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-12-19",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-12-20",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-12-21",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-12-22",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-12-23",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-24",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-12-25",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-12-26",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-12-27",
            "rate_usd": 169.0
          },
          {
            "arrival_date": "2026-12-28",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2026-12-29",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2026-12-30",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2026-12-31",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2027-01-01",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2027-01-02",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2027-01-03",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-04",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-01-05",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-01-06",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-01-07",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-08",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-09",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-10",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-11",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2027-01-12",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-01-13",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-14",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-15",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-16",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-17",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-18",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-19",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-01-20",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-21",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-22",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-23",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-24",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-25",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-01-26",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-01-27",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-01-28",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-29",
            "rate_usd": 199.0
          },
          {
            "arrival_date": "2027-01-30",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-01-31",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-02-01",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2027-02-02",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2027-02-03",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-02-04",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-02-05",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-02-06",
            "rate_usd": 209.0
          },
          {
            "arrival_date": "2027-02-07",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-02-08",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2027-02-09",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2027-02-10",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2027-02-11",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-02-12",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-02-13",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-02-14",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2027-02-15",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2027-02-16",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2027-02-17",
            "rate_usd": 299.0
          }
        ]
      }
    },
    "Q4": {
      "start": "2027-02-18",
      "end": "2027-05-20",
      "observation": "Spring season",
      "lines": {
        "aka_white_house": [
          {
            "arrival_date": "2027-02-18",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-21",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-22",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-23",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-24",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-25",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-02-28",
            "rate_usd": 176.0
          },
          {
            "arrival_date": "2027-03-01",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-02",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-03",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-04",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-07",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-08",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-09",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-10",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-11",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-14",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-15",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-16",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-17",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-18",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-21",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-22",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-23",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-24",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-25",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-28",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-29",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-30",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-03-31",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-04-01",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-04-04",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-04-05",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-04-06",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-04-07",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-04-08",
            "rate_usd": 356.0
          },
          {
            "arrival_date": "2027-04-10",
            "rate_usd": 833.0
          },
          {
            "arrival_date": "2027-04-11",
            "rate_usd": 833.0
          },
          {
            "arrival_date": "2027-04-12",
            "rate_usd": 833.0
          },
          {
            "arrival_date": "2027-04-13",
            "rate_usd": 833.0
          },
          {
            "arrival_date": "2027-04-14",
            "rate_usd": 833.0
          },
          {
            "arrival_date": "2027-04-15",
            "rate_usd": 833.0
          },
          {
            "arrival_date": "2027-04-16",
            "rate_usd": 833.0
          },
          {
            "arrival_date": "2027-04-17",
            "rate_usd": 833.0
          },
          {
            "arrival_date": "2027-04-18",
            "rate_usd": 833.0
          },
          {
            "arrival_date": "2027-04-19",
            "rate_usd": 410.0
          },
          {
            "arrival_date": "2027-04-20",
            "rate_usd": 410.0
          },
          {
            "arrival_date": "2027-04-21",
            "rate_usd": 410.0
          },
          {
            "arrival_date": "2027-04-22",
            "rate_usd": 410.0
          }
        ],
        "ri_downtown": [
          {
            "arrival_date": "2027-02-18",
            "rate_usd": 179.0
          },
          {
            "arrival_date": "2027-02-19",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-02-20",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-02-21",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-02-22",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2027-02-24",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2027-02-25",
            "rate_usd": 189.0
          },
          {
            "arrival_date": "2027-02-26",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2027-02-27",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2027-02-28",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2027-03-01",
            "rate_usd": 439.0
          },
          {
            "arrival_date": "2027-03-03",
            "rate_usd": 439.0
          },
          {
            "arrival_date": "2027-03-04",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2027-03-05",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-03-06",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-03-11",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2027-03-12",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-03-13",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2027-03-14",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2027-03-15",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2027-03-17",
            "rate_usd": 409.0
          },
          {
            "arrival_date": "2027-04-01",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-04-02",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-04-03",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-04-04",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2027-04-05",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2027-04-06",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2027-04-07",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2027-04-08",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2027-04-09",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2027-04-10",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2027-04-11",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2027-04-12",
            "rate_usd": 439.0
          },
          {
            "arrival_date": "2027-04-13",
            "rate_usd": 439.0
          },
          {
            "arrival_date": "2027-04-14",
            "rate_usd": 439.0
          },
          {
            "arrival_date": "2027-04-15",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2027-04-16",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2027-04-17",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2027-04-18",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2027-04-19",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2027-04-25",
            "rate_usd": 259.0
          }
        ],
        "ri_dupont_circle": [
          {
            "arrival_date": "2027-02-18",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-02-19",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2027-02-20",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-02-21",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2027-02-22",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2027-02-23",
            "rate_usd": 319.0
          },
          {
            "arrival_date": "2027-02-24",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2027-02-25",
            "rate_usd": 219.0
          },
          {
            "arrival_date": "2027-02-26",
            "rate_usd": 229.0
          },
          {
            "arrival_date": "2027-02-27",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2027-02-28",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-03-01",
            "rate_usd": 389.0
          },
          {
            "arrival_date": "2027-03-02",
            "rate_usd": 429.0
          },
          {
            "arrival_date": "2027-03-03",
            "rate_usd": 419.0
          },
          {
            "arrival_date": "2027-03-04",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2027-03-05",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2027-03-06",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2027-03-07",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-03-08",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2027-03-09",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2027-03-10",
            "rate_usd": 419.0
          },
          {
            "arrival_date": "2027-03-11",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2027-03-12",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2027-03-13",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2027-03-14",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2027-03-15",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2027-03-16",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2027-03-17",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2027-03-18",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2027-03-19",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2027-03-20",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2027-03-21",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2027-03-22",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2027-03-23",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2027-03-24",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2027-03-25",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2027-03-26",
            "rate_usd": 279.0
          },
          {
            "arrival_date": "2027-03-27",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2027-03-28",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2027-03-29",
            "rate_usd": 369.0
          },
          {
            "arrival_date": "2027-03-30",
            "rate_usd": 399.0
          },
          {
            "arrival_date": "2027-03-31",
            "rate_usd": 379.0
          },
          {
            "arrival_date": "2027-04-01",
            "rate_usd": 459.0
          },
          {
            "arrival_date": "2027-04-02",
            "rate_usd": 459.0
          },
          {
            "arrival_date": "2027-04-03",
            "rate_usd": 459.0
          }
        ],
        "ri_foggy_bottom": [],
        "ri_national_mall": [
          {
            "arrival_date": "2027-02-18",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2027-02-19",
            "rate_usd": 239.0
          },
          {
            "arrival_date": "2027-02-20",
            "rate_usd": 249.0
          },
          {
            "arrival_date": "2027-02-21",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-02-22",
            "rate_usd": 299.0
          },
          {
            "arrival_date": "2027-02-23",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-02-24",
            "rate_usd": 309.0
          },
          {
            "arrival_date": "2027-02-25",
            "rate_usd": 269.0
          },
          {
            "arrival_date": "2027-02-26",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2027-02-27",
            "rate_usd": 259.0
          },
          {
            "arrival_date": "2027-02-28",
            "rate_usd": 289.0
          },
          {
            "arrival_date": "2027-03-01",
            "rate_usd": 395.0
          },
          {
            "arrival_date": "2027-03-02",
            "rate_usd": 395.0
          },
          {
            "arrival_date": "2027-03-03",
            "rate_usd": 386.0
          },
          {
            "arrival_date": "2027-03-04",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2027-03-05",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2027-03-06",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2027-03-07",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2027-03-08",
            "rate_usd": 386.0
          },
          {
            "arrival_date": "2027-03-09",
            "rate_usd": 386.0
          },
          {
            "arrival_date": "2027-03-10",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-03-11",
            "rate_usd": 368.0
          },
          {
            "arrival_date": "2027-03-12",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2027-03-13",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2027-03-14",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2027-03-15",
            "rate_usd": 386.0
          },
          {
            "arrival_date": "2027-03-16",
            "rate_usd": 386.0
          },
          {
            "arrival_date": "2027-03-17",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-03-18",
            "rate_usd": 368.0
          },
          {
            "arrival_date": "2027-03-19",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2027-03-20",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2027-03-21",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2027-03-22",
            "rate_usd": 368.0
          },
          {
            "arrival_date": "2027-03-23",
            "rate_usd": 395.0
          },
          {
            "arrival_date": "2027-03-24",
            "rate_usd": 359.0
          },
          {
            "arrival_date": "2027-03-25",
            "rate_usd": 368.0
          },
          {
            "arrival_date": "2027-03-26",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2027-03-27",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2027-03-28",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2027-03-29",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2027-03-30",
            "rate_usd": 395.0
          },
          {
            "arrival_date": "2027-03-31",
            "rate_usd": 368.0
          },
          {
            "arrival_date": "2027-04-01",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2027-04-02",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2027-04-03",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2027-04-04",
            "rate_usd": 329.0
          },
          {
            "arrival_date": "2027-04-05",
            "rate_usd": 386.0
          },
          {
            "arrival_date": "2027-04-06",
            "rate_usd": 395.0
          },
          {
            "arrival_date": "2027-04-07",
            "rate_usd": 368.0
          },
          {
            "arrival_date": "2027-04-08",
            "rate_usd": 368.0
          },
          {
            "arrival_date": "2027-04-09",
            "rate_usd": 349.0
          },
          {
            "arrival_date": "2027-04-10",
            "rate_usd": 339.0
          },
          {
            "arrival_date": "2027-04-11",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-12",
            "rate_usd": 368.0
          },
          {
            "arrival_date": "2027-04-13",
            "rate_usd": 395.0
          },
          {
            "arrival_date": "2027-04-14",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-15",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-16",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-17",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-18",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-19",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-20",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-21",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-22",
            "rate_usd": 494.0
          },
          {
            "arrival_date": "2027-04-23",
            "rate_usd": 494.0
          },
          {
            "arrival_date": "2027-04-24",
            "rate_usd": 494.0
          },
          {
            "arrival_date": "2027-04-25",
            "rate_usd": 494.0
          },
          {
            "arrival_date": "2027-04-26",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-27",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-28",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-29",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-04-30",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-05-01",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-05-02",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-05-03",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-05-04",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-05-05",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-05-06",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-05-07",
            "rate_usd": 377.0
          },
          {
            "arrival_date": "2027-05-08",
            "rate_usd": 377.0
          }
        ]
      }
    }
  },
  "compset_flat_stretches": [
    {
      "start_date": "2026-07-06",
      "end_date": "2026-07-26",
      "rate": 293,
      "days": 21
    },
    {
      "start_date": "2026-08-09",
      "end_date": "2026-08-20",
      "rate": 185,
      "days": 12
    },
    {
      "start_date": "2026-09-08",
      "end_date": "2026-09-30",
      "rate": 356,
      "days": 23
    },
    {
      "start_date": "2026-10-01",
      "end_date": "2026-10-29",
      "rate": 320,
      "days": 29
    },
    {
      "start_date": "2026-11-18",
      "end_date": "2027-02-28",
      "rate": 176,
      "days": 103
    },
    {
      "start_date": "2027-03-01",
      "end_date": "2027-04-08",
      "rate": 356,
      "days": 39
    }
  ],
  "flatness_scorecard": {
    "rows": [
      {
        "property": "aka_white_house",
        "n_observed": 244,
        "n_on_plateau": 159,
        "pct_flat": 0.6516393442622951,
        "longest_plateau_days": 103,
        "plateau_values_usd": [
          176.0,
          356.0,
          320.0,
          356.0,
          293.0,
          185.0
        ]
      },
      {
        "property": "ri_downtown",
        "n_observed": 269,
        "n_on_plateau": 14,
        "pct_flat": 0.05204460966542751,
        "longest_plateau_days": 14,
        "plateau_values_usd": [
          159.0
        ]
      },
      {
        "property": "ri_dupont_circle",
        "n_observed": 313,
        "n_on_plateau": 0,
        "pct_flat": 0.0,
        "longest_plateau_days": 0,
        "plateau_values_usd": []
      },
      {
        "property": "ri_foggy_bottom",
        "n_observed": 220,
        "n_on_plateau": 0,
        "pct_flat": 0.0,
        "longest_plateau_days": 0,
        "plateau_values_usd": []
      },
      {
        "property": "ri_national_mall",
        "n_observed": 353,
        "n_on_plateau": 13,
        "pct_flat": 0.036827195467422094,
        "longest_plateau_days": 13,
        "plateau_values_usd": [
          377.0
        ]
      }
    ]
  },
  "rates": [
    {
      "property": "aka_white_house",
      "arrival_date": "2026-05-20",
      "dow": "Wed",
      "rate_usd": 716.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-05-20",
      "dow": "Wed",
      "rate_usd": 429.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-05-20",
      "dow": "Wed",
      "rate_usd": 389.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-05-20",
      "dow": "Wed",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-05-20",
      "dow": "Wed",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-05-21",
      "dow": "Thu",
      "rate_usd": 716.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-05-21",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-05-21",
      "dow": "Thu",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-05-21",
      "dow": "Thu",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-05-21",
      "dow": "Thu",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-05-22",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-05-22",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-05-22",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-05-22",
      "dow": "Fri",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-05-22",
      "dow": "Fri",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-05-23",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-05-23",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-05-23",
      "dow": "Sat",
      "rate_usd": 304.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-05-23",
      "dow": "Sat",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-05-23",
      "dow": "Sat",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-05-24",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-05-24",
      "dow": "Sun",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-05-24",
      "dow": "Sun",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-05-24",
      "dow": "Sun",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-05-24",
      "dow": "Sun",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-05-25",
      "dow": "Mon",
      "rate_usd": 203.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-05-25",
      "dow": "Mon",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-05-25",
      "dow": "Mon",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-05-25",
      "dow": "Mon",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-05-25",
      "dow": "Mon",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-05-26",
      "dow": "Tue",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-05-26",
      "dow": "Tue",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-05-26",
      "dow": "Tue",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-05-26",
      "dow": "Tue",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-05-26",
      "dow": "Tue",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-05-27",
      "dow": "Wed",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-05-27",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-05-27",
      "dow": "Wed",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-05-27",
      "dow": "Wed",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-05-27",
      "dow": "Wed",
      "rate_usd": 659.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-05-28",
      "dow": "Thu",
      "rate_usd": 248.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-05-28",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-05-28",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-05-28",
      "dow": "Thu",
      "rate_usd": 304.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-05-28",
      "dow": "Thu",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-05-29",
      "dow": "Fri",
      "rate_usd": 248.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-05-29",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-05-29",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-05-29",
      "dow": "Fri",
      "rate_usd": 304.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-05-29",
      "dow": "Fri",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-05-30",
      "dow": "Sat",
      "rate_usd": 248.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-05-30",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-05-30",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-05-30",
      "dow": "Sat",
      "rate_usd": 274.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-05-30",
      "dow": "Sat",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-05-31",
      "dow": "Sun",
      "rate_usd": 248.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-05-31",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-05-31",
      "dow": "Sun",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-05-31",
      "dow": "Sun",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-05-31",
      "dow": "Sun",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-01",
      "dow": "Mon",
      "rate_usd": 473.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-01",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-01",
      "dow": "Mon",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-01",
      "dow": "Mon",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-01",
      "dow": "Mon",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-02",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-02",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-02",
      "dow": "Tue",
      "rate_usd": 429.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-02",
      "dow": "Tue",
      "rate_usd": 444.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-02",
      "dow": "Tue",
      "rate_usd": 440.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-03",
      "dow": "Wed",
      "rate_usd": 621.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-03",
      "dow": "Wed",
      "rate_usd": 549.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-03",
      "dow": "Wed",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-03",
      "dow": "Wed",
      "rate_usd": 429.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-03",
      "dow": "Wed",
      "rate_usd": 440.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-04",
      "dow": "Thu",
      "rate_usd": 302.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-04",
      "dow": "Thu",
      "rate_usd": 419.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-04",
      "dow": "Thu",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-04",
      "dow": "Thu",
      "rate_usd": 314.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-04",
      "dow": "Thu",
      "rate_usd": 368.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-05",
      "dow": "Fri",
      "rate_usd": 230.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-05",
      "dow": "Fri",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-05",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-05",
      "dow": "Fri",
      "rate_usd": 284.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-05",
      "dow": "Fri",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-06",
      "dow": "Sat",
      "rate_usd": 230.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-06",
      "dow": "Sat",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-06",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-06",
      "dow": "Sat",
      "rate_usd": 264.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-06",
      "dow": "Sat",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-07",
      "dow": "Sun",
      "rate_usd": 230.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-07",
      "dow": "Sun",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-07",
      "dow": "Sun",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-07",
      "dow": "Sun",
      "rate_usd": 264.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-07",
      "dow": "Sun",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-08",
      "dow": "Mon",
      "rate_usd": 446.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-08",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "no_flex"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-08",
      "dow": "Mon",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-08",
      "dow": "Mon",
      "rate_usd": 394.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-08",
      "dow": "Mon",
      "rate_usd": 476.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-09",
      "dow": "Tue",
      "rate_usd": 572.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-09",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-09",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-09",
      "dow": "Tue",
      "rate_usd": 459.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-09",
      "dow": "Tue",
      "rate_usd": 530.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-10",
      "dow": "Wed",
      "rate_usd": 500.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-10",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-10",
      "dow": "Wed",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-10",
      "dow": "Wed",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-10",
      "dow": "Wed",
      "rate_usd": 539.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-11",
      "dow": "Thu",
      "rate_usd": 473.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-11",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-11",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-11",
      "dow": "Thu",
      "rate_usd": 334.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-11",
      "dow": "Thu",
      "rate_usd": 494.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-12",
      "dow": "Fri",
      "rate_usd": 473.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-12",
      "dow": "Fri",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-12",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-12",
      "dow": "Fri",
      "rate_usd": 294.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-12",
      "dow": "Fri",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-13",
      "dow": "Sat",
      "rate_usd": 653.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-13",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-13",
      "dow": "Sat",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-13",
      "dow": "Sat",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-13",
      "dow": "Sat",
      "rate_usd": 467.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-14",
      "dow": "Sun",
      "rate_usd": 716.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-14",
      "dow": "Sun",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-14",
      "dow": "Sun",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-14",
      "dow": "Sun",
      "rate_usd": 314.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-14",
      "dow": "Sun",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-15",
      "dow": "Mon",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-15",
      "dow": "Mon",
      "rate_usd": 509.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-15",
      "dow": "Mon",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-15",
      "dow": "Mon",
      "rate_usd": 344.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-15",
      "dow": "Mon",
      "rate_usd": 404.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-16",
      "dow": "Tue",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-16",
      "dow": "Tue",
      "rate_usd": 509.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-16",
      "dow": "Tue",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-16",
      "dow": "Tue",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-16",
      "dow": "Tue",
      "rate_usd": 539.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-17",
      "dow": "Wed",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-17",
      "dow": "Wed",
      "rate_usd": 479.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-17",
      "dow": "Wed",
      "rate_usd": 499.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-17",
      "dow": "Wed",
      "rate_usd": 374.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-17",
      "dow": "Wed",
      "rate_usd": 395.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-18",
      "dow": "Thu",
      "rate_usd": 230.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-18",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "no_flex"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-18",
      "dow": "Thu",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-18",
      "dow": "Thu",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-18",
      "dow": "Thu",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-19",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-19",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-19",
      "dow": "Fri",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-19",
      "dow": "Fri",
      "rate_usd": 264.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-19",
      "dow": "Fri",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-20",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-20",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-20",
      "dow": "Sat",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-20",
      "dow": "Sat",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-20",
      "dow": "Sat",
      "rate_usd": 368.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-21",
      "dow": "Sun",
      "rate_usd": 203.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-21",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-21",
      "dow": "Sun",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-21",
      "dow": "Sun",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-21",
      "dow": "Sun",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-22",
      "dow": "Mon",
      "rate_usd": 383.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-22",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-22",
      "dow": "Mon",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-22",
      "dow": "Mon",
      "rate_usd": 429.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-22",
      "dow": "Mon",
      "rate_usd": 476.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-23",
      "dow": "Tue",
      "rate_usd": 446.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-23",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-23",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-23",
      "dow": "Tue",
      "rate_usd": 489.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-23",
      "dow": "Tue",
      "rate_usd": 494.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-24",
      "dow": "Wed",
      "rate_usd": 446.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-24",
      "dow": "Wed",
      "rate_usd": 679.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-24",
      "dow": "Wed",
      "rate_usd": 559.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-24",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-24",
      "dow": "Wed",
      "rate_usd": 503.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-25",
      "dow": "Thu",
      "rate_usd": 446.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-25",
      "dow": "Thu",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-25",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-25",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-25",
      "dow": "Thu",
      "rate_usd": 323.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-26",
      "dow": "Fri",
      "rate_usd": 383.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-26",
      "dow": "Fri",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-26",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-26",
      "dow": "Fri",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-26",
      "dow": "Fri",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-27",
      "dow": "Sat",
      "rate_usd": 383.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-27",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-27",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-27",
      "dow": "Sat",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-27",
      "dow": "Sat",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-28",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-28",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "no_flex"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-28",
      "dow": "Sun",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-28",
      "dow": "Sun",
      "rate_usd": 284.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-28",
      "dow": "Sun",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-29",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-29",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "no_flex"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-29",
      "dow": "Mon",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-29",
      "dow": "Mon",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-29",
      "dow": "Mon",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-06-30",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-06-30",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "no_flex"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-06-30",
      "dow": "Tue",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-06-30",
      "dow": "Tue",
      "rate_usd": 304.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-06-30",
      "dow": "Tue",
      "rate_usd": 479.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-01",
      "dow": "Wed",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-01",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "no_flex"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-01",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "no_flex"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-01",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "no_flex"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-01",
      "dow": "Wed",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-02",
      "dow": "Thu",
      "rate_usd": 383.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-02",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "no_flex"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-02",
      "dow": "Thu",
      "rate_usd": 469.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-02",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-02",
      "dow": "Thu",
      "rate_usd": 529.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-03",
      "dow": "Fri",
      "rate_usd": 1391.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-03",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-03",
      "dow": "Fri",
      "rate_usd": 529.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-03",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-03",
      "dow": "Fri",
      "rate_usd": 629.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-04",
      "dow": "Sat",
      "rate_usd": 1391.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-04",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-04",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-04",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-04",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-05",
      "dow": "Sun",
      "rate_usd": 383.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-05",
      "dow": "Sun",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-05",
      "dow": "Sun",
      "rate_usd": 469.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-05",
      "dow": "Sun",
      "rate_usd": 354.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-05",
      "dow": "Sun",
      "rate_usd": 534.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-06",
      "dow": "Mon",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-06",
      "dow": "Mon",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-06",
      "dow": "Mon",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-06",
      "dow": "Mon",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-06",
      "dow": "Mon",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-07",
      "dow": "Tue",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-07",
      "dow": "Tue",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-07",
      "dow": "Tue",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-07",
      "dow": "Tue",
      "rate_usd": 264.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-07",
      "dow": "Tue",
      "rate_usd": 350.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-08",
      "dow": "Wed",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-08",
      "dow": "Wed",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-08",
      "dow": "Wed",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-08",
      "dow": "Wed",
      "rate_usd": 284.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-08",
      "dow": "Wed",
      "rate_usd": 440.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-09",
      "dow": "Thu",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-09",
      "dow": "Thu",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-09",
      "dow": "Thu",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-09",
      "dow": "Thu",
      "rate_usd": 244.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-09",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-10",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-10",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-10",
      "dow": "Fri",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-10",
      "dow": "Fri",
      "rate_usd": 274.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-10",
      "dow": "Fri",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-11",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-11",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-11",
      "dow": "Sat",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-11",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-11",
      "dow": "Sat",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-12",
      "dow": "Sun",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-12",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-12",
      "dow": "Sun",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-12",
      "dow": "Sun",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-12",
      "dow": "Sun",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-13",
      "dow": "Mon",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-13",
      "dow": "Mon",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-13",
      "dow": "Mon",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-13",
      "dow": "Mon",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-13",
      "dow": "Mon",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-14",
      "dow": "Tue",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-14",
      "dow": "Tue",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-14",
      "dow": "Tue",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-14",
      "dow": "Tue",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-14",
      "dow": "Tue",
      "rate_usd": 458.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-15",
      "dow": "Wed",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-15",
      "dow": "Wed",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-15",
      "dow": "Wed",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-15",
      "dow": "Wed",
      "rate_usd": 294.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-15",
      "dow": "Wed",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-16",
      "dow": "Thu",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-16",
      "dow": "Thu",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-16",
      "dow": "Thu",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-16",
      "dow": "Thu",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-16",
      "dow": "Thu",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-17",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-17",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-17",
      "dow": "Fri",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-17",
      "dow": "Fri",
      "rate_usd": 274.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-17",
      "dow": "Fri",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-18",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-18",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-18",
      "dow": "Sat",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-18",
      "dow": "Sat",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-18",
      "dow": "Sat",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-19",
      "dow": "Sun",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-19",
      "dow": "Sun",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-19",
      "dow": "Sun",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-19",
      "dow": "Sun",
      "rate_usd": 214.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-19",
      "dow": "Sun",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-20",
      "dow": "Mon",
      "rate_usd": 302.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-20",
      "dow": "Mon",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-20",
      "dow": "Mon",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-20",
      "dow": "Mon",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-20",
      "dow": "Mon",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-21",
      "dow": "Tue",
      "rate_usd": 302.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-21",
      "dow": "Tue",
      "rate_usd": 459.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-21",
      "dow": "Tue",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-21",
      "dow": "Tue",
      "rate_usd": 294.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-21",
      "dow": "Tue",
      "rate_usd": 278.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-22",
      "dow": "Wed",
      "rate_usd": 302.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-22",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-22",
      "dow": "Wed",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-22",
      "dow": "Wed",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-22",
      "dow": "Wed",
      "rate_usd": 278.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-23",
      "dow": "Thu",
      "rate_usd": 302.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-23",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-23",
      "dow": "Thu",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-23",
      "dow": "Thu",
      "rate_usd": 264.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-23",
      "dow": "Thu",
      "rate_usd": 278.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-24",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-24",
      "dow": "Fri",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-24",
      "dow": "Fri",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-24",
      "dow": "Fri",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-24",
      "dow": "Fri",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-25",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-25",
      "dow": "Sat",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-25",
      "dow": "Sat",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-25",
      "dow": "Sat",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-25",
      "dow": "Sat",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-26",
      "dow": "Sun",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-26",
      "dow": "Sun",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-26",
      "dow": "Sun",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-26",
      "dow": "Sun",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-26",
      "dow": "Sun",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-27",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-27",
      "dow": "Mon",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-27",
      "dow": "Mon",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-27",
      "dow": "Mon",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-27",
      "dow": "Mon",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-28",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-28",
      "dow": "Tue",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-28",
      "dow": "Tue",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-28",
      "dow": "Tue",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-28",
      "dow": "Tue",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-29",
      "dow": "Wed",
      "rate_usd": 230.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-29",
      "dow": "Wed",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-29",
      "dow": "Wed",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-29",
      "dow": "Wed",
      "rate_usd": 264.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-29",
      "dow": "Wed",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-30",
      "dow": "Thu",
      "rate_usd": 230.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-30",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-30",
      "dow": "Thu",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-30",
      "dow": "Thu",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-30",
      "dow": "Thu",
      "rate_usd": 233.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-07-31",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-07-31",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-07-31",
      "dow": "Fri",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-07-31",
      "dow": "Fri",
      "rate_usd": 264.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-07-31",
      "dow": "Fri",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-01",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-01",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-01",
      "dow": "Sat",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-01",
      "dow": "Sat",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-01",
      "dow": "Sat",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-02",
      "dow": "Sun",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-02",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-02",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-02",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-02",
      "dow": "Sun",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-03",
      "dow": "Mon",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-03",
      "dow": "Mon",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-03",
      "dow": "Mon",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-03",
      "dow": "Mon",
      "rate_usd": 194.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-03",
      "dow": "Mon",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-04",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-04",
      "dow": "Tue",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-04",
      "dow": "Tue",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-04",
      "dow": "Tue",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-04",
      "dow": "Tue",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-05",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-05",
      "dow": "Wed",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-05",
      "dow": "Wed",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-05",
      "dow": "Wed",
      "rate_usd": 244.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-05",
      "dow": "Wed",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-06",
      "dow": "Thu",
      "rate_usd": 248.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-06",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-06",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-06",
      "dow": "Thu",
      "rate_usd": 204.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-06",
      "dow": "Thu",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-07",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-07",
      "dow": "Fri",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-07",
      "dow": "Fri",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-07",
      "dow": "Fri",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-07",
      "dow": "Fri",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-08",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-08",
      "dow": "Sat",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-08",
      "dow": "Sat",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-08",
      "dow": "Sat",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-08",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-09",
      "dow": "Sun",
      "rate_usd": 185.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-09",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-09",
      "dow": "Sun",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-09",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-09",
      "dow": "Sun",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-10",
      "dow": "Mon",
      "rate_usd": 185.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-10",
      "dow": "Mon",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-10",
      "dow": "Mon",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-10",
      "dow": "Mon",
      "rate_usd": 194.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-10",
      "dow": "Mon",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-11",
      "dow": "Tue",
      "rate_usd": 185.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-11",
      "dow": "Tue",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-11",
      "dow": "Tue",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-11",
      "dow": "Tue",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-11",
      "dow": "Tue",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-12",
      "dow": "Wed",
      "rate_usd": 185.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-12",
      "dow": "Wed",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-12",
      "dow": "Wed",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-12",
      "dow": "Wed",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-12",
      "dow": "Wed",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-13",
      "dow": "Thu",
      "rate_usd": 185.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-13",
      "dow": "Thu",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-13",
      "dow": "Thu",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-13",
      "dow": "Thu",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-13",
      "dow": "Thu",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-14",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-14",
      "dow": "Fri",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-14",
      "dow": "Fri",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-14",
      "dow": "Fri",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-14",
      "dow": "Fri",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-15",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "los_restricted"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-15",
      "dow": "Sat",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-15",
      "dow": "Sat",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-15",
      "dow": "Sat",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-15",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-16",
      "dow": "Sun",
      "rate_usd": 185.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-16",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-16",
      "dow": "Sun",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-16",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-16",
      "dow": "Sun",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-17",
      "dow": "Mon",
      "rate_usd": 185.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-17",
      "dow": "Mon",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-17",
      "dow": "Mon",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-17",
      "dow": "Mon",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-17",
      "dow": "Mon",
      "rate_usd": 467.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-18",
      "dow": "Tue",
      "rate_usd": 185.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-18",
      "dow": "Tue",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-18",
      "dow": "Tue",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-18",
      "dow": "Tue",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-18",
      "dow": "Tue",
      "rate_usd": 413.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-19",
      "dow": "Wed",
      "rate_usd": 185.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-19",
      "dow": "Wed",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-19",
      "dow": "Wed",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-19",
      "dow": "Wed",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-19",
      "dow": "Wed",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-20",
      "dow": "Thu",
      "rate_usd": 185.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-20",
      "dow": "Thu",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-20",
      "dow": "Thu",
      "rate_usd": 529.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-20",
      "dow": "Thu",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-20",
      "dow": "Thu",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-21",
      "dow": "Fri",
      "rate_usd": 473.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-21",
      "dow": "Fri",
      "rate_usd": 469.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-21",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-21",
      "dow": "Fri",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-21",
      "dow": "Fri",
      "rate_usd": 512.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-22",
      "dow": "Sat",
      "rate_usd": 473.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-22",
      "dow": "Sat",
      "rate_usd": 469.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-22",
      "dow": "Sat",
      "rate_usd": 529.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-22",
      "dow": "Sat",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-22",
      "dow": "Sat",
      "rate_usd": 512.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-23",
      "dow": "Sun",
      "rate_usd": 383.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-23",
      "dow": "Sun",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-23",
      "dow": "Sun",
      "rate_usd": 499.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-23",
      "dow": "Sun",
      "rate_usd": 334.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-23",
      "dow": "Sun",
      "rate_usd": 512.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-24",
      "dow": "Mon",
      "rate_usd": 167.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-24",
      "dow": "Mon",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-24",
      "dow": "Mon",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-24",
      "dow": "Mon",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-24",
      "dow": "Mon",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-25",
      "dow": "Tue",
      "rate_usd": 167.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-25",
      "dow": "Tue",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-25",
      "dow": "Tue",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-25",
      "dow": "Tue",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-25",
      "dow": "Tue",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-26",
      "dow": "Wed",
      "rate_usd": 167.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-26",
      "dow": "Wed",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-26",
      "dow": "Wed",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-26",
      "dow": "Wed",
      "rate_usd": 204.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-26",
      "dow": "Wed",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-27",
      "dow": "Thu",
      "rate_usd": 167.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-27",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-27",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-27",
      "dow": "Thu",
      "rate_usd": 204.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-27",
      "dow": "Thu",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-28",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-28",
      "dow": "Fri",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-28",
      "dow": "Fri",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-28",
      "dow": "Fri",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-28",
      "dow": "Fri",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-29",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-29",
      "dow": "Sat",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-29",
      "dow": "Sat",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-29",
      "dow": "Sat",
      "rate_usd": 234.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-29",
      "dow": "Sat",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-30",
      "dow": "Sun",
      "rate_usd": 167.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-30",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-30",
      "dow": "Sun",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-30",
      "dow": "Sun",
      "rate_usd": 224.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-30",
      "dow": "Sun",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-08-31",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-08-31",
      "dow": "Mon",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-08-31",
      "dow": "Mon",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-08-31",
      "dow": "Mon",
      "rate_usd": 194.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-08-31",
      "dow": "Mon",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-01",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-01",
      "dow": "Tue",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-01",
      "dow": "Tue",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-01",
      "dow": "Tue",
      "rate_usd": 214.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-01",
      "dow": "Tue",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-02",
      "dow": "Wed",
      "rate_usd": 167.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-02",
      "dow": "Wed",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-02",
      "dow": "Wed",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-02",
      "dow": "Wed",
      "rate_usd": 224.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-02",
      "dow": "Wed",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-03",
      "dow": "Thu",
      "rate_usd": 167.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-03",
      "dow": "Thu",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-03",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-03",
      "dow": "Thu",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-03",
      "dow": "Thu",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-04",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-04",
      "dow": "Fri",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-04",
      "dow": "Fri",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-04",
      "dow": "Fri",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-04",
      "dow": "Fri",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-05",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-05",
      "dow": "Sat",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-05",
      "dow": "Sat",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-05",
      "dow": "Sat",
      "rate_usd": 234.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-05",
      "dow": "Sat",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-06",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-06",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-06",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-06",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-06",
      "dow": "Sun",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-07",
      "dow": "Mon",
      "rate_usd": 167.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-07",
      "dow": "Mon",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-07",
      "dow": "Mon",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-07",
      "dow": "Mon",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-07",
      "dow": "Mon",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-08",
      "dow": "Tue",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-08",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-08",
      "dow": "Tue",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-08",
      "dow": "Tue",
      "rate_usd": 264.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-08",
      "dow": "Tue",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-09",
      "dow": "Wed",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-09",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-09",
      "dow": "Wed",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-09",
      "dow": "Wed",
      "rate_usd": 274.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-09",
      "dow": "Wed",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-10",
      "dow": "Thu",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-10",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-10",
      "dow": "Thu",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-10",
      "dow": "Thu",
      "rate_usd": 244.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-10",
      "dow": "Thu",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-11",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-11",
      "dow": "Fri",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-11",
      "dow": "Fri",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-11",
      "dow": "Fri",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-11",
      "dow": "Fri",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-12",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-12",
      "dow": "Sat",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-12",
      "dow": "Sat",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-12",
      "dow": "Sat",
      "rate_usd": 234.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-12",
      "dow": "Sat",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-13",
      "dow": "Sun",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-13",
      "dow": "Sun",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-13",
      "dow": "Sun",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-13",
      "dow": "Sun",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-13",
      "dow": "Sun",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-14",
      "dow": "Mon",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-14",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-14",
      "dow": "Mon",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-14",
      "dow": "Mon",
      "rate_usd": 334.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-14",
      "dow": "Mon",
      "rate_usd": 458.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-15",
      "dow": "Tue",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-15",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-15",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-15",
      "dow": "Tue",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-15",
      "dow": "Tue",
      "rate_usd": 485.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-16",
      "dow": "Wed",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-16",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-16",
      "dow": "Wed",
      "rate_usd": 499.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-16",
      "dow": "Wed",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-16",
      "dow": "Wed",
      "rate_usd": 485.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-17",
      "dow": "Thu",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-17",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-17",
      "dow": "Thu",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-17",
      "dow": "Thu",
      "rate_usd": 294.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-17",
      "dow": "Thu",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-18",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-18",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-18",
      "dow": "Fri",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-18",
      "dow": "Fri",
      "rate_usd": 264.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-18",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-19",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-19",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-19",
      "dow": "Sat",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-19",
      "dow": "Sat",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-19",
      "dow": "Sat",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-20",
      "dow": "Sun",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-20",
      "dow": "Sun",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-20",
      "dow": "Sun",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-20",
      "dow": "Sun",
      "rate_usd": 264.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-20",
      "dow": "Sun",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-21",
      "dow": "Mon",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-21",
      "dow": "Mon",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-21",
      "dow": "Mon",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-21",
      "dow": "Mon",
      "rate_usd": 284.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-21",
      "dow": "Mon",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-22",
      "dow": "Tue",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-22",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-22",
      "dow": "Tue",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-22",
      "dow": "Tue",
      "rate_usd": 334.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-22",
      "dow": "Tue",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-23",
      "dow": "Wed",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-23",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-23",
      "dow": "Wed",
      "rate_usd": 419.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-23",
      "dow": "Wed",
      "rate_usd": 364.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-23",
      "dow": "Wed",
      "rate_usd": 368.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-24",
      "dow": "Thu",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-24",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-24",
      "dow": "Thu",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-24",
      "dow": "Thu",
      "rate_usd": 324.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-24",
      "dow": "Thu",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-25",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-25",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-25",
      "dow": "Fri",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-25",
      "dow": "Fri",
      "rate_usd": 294.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-25",
      "dow": "Fri",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-26",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-26",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-26",
      "dow": "Sat",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-26",
      "dow": "Sat",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-26",
      "dow": "Sat",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-27",
      "dow": "Sun",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-27",
      "dow": "Sun",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-27",
      "dow": "Sun",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-27",
      "dow": "Sun",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-27",
      "dow": "Sun",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-28",
      "dow": "Mon",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-28",
      "dow": "Mon",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-28",
      "dow": "Mon",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-28",
      "dow": "Mon",
      "rate_usd": 324.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-28",
      "dow": "Mon",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-29",
      "dow": "Tue",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-29",
      "dow": "Tue",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-29",
      "dow": "Tue",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-29",
      "dow": "Tue",
      "rate_usd": 334.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-29",
      "dow": "Tue",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-09-30",
      "dow": "Wed",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-09-30",
      "dow": "Wed",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-09-30",
      "dow": "Wed",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-09-30",
      "dow": "Wed",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-09-30",
      "dow": "Wed",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-01",
      "dow": "Thu",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-01",
      "dow": "Thu",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-01",
      "dow": "Thu",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-01",
      "dow": "Thu",
      "rate_usd": 294.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-01",
      "dow": "Thu",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-02",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-02",
      "dow": "Fri",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-02",
      "dow": "Fri",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-02",
      "dow": "Fri",
      "rate_usd": 294.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-02",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-03",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-03",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-03",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-03",
      "dow": "Sat",
      "rate_usd": 294.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-03",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-04",
      "dow": "Sun",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-04",
      "dow": "Sun",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-04",
      "dow": "Sun",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-04",
      "dow": "Sun",
      "rate_usd": 294.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-04",
      "dow": "Sun",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-05",
      "dow": "Mon",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-05",
      "dow": "Mon",
      "rate_usd": 429.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-05",
      "dow": "Mon",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-05",
      "dow": "Mon",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-05",
      "dow": "Mon",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-06",
      "dow": "Tue",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-06",
      "dow": "Tue",
      "rate_usd": 449.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-06",
      "dow": "Tue",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-06",
      "dow": "Tue",
      "rate_usd": 389.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-06",
      "dow": "Tue",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-07",
      "dow": "Wed",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-07",
      "dow": "Wed",
      "rate_usd": 469.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-07",
      "dow": "Wed",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-07",
      "dow": "Wed",
      "rate_usd": 344.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-07",
      "dow": "Wed",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-08",
      "dow": "Thu",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-08",
      "dow": "Thu",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-08",
      "dow": "Thu",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-08",
      "dow": "Thu",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-08",
      "dow": "Thu",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-09",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-09",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-09",
      "dow": "Fri",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-09",
      "dow": "Fri",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-09",
      "dow": "Fri",
      "rate_usd": 395.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-10",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-10",
      "dow": "Sat",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-10",
      "dow": "Sat",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-10",
      "dow": "Sat",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-10",
      "dow": "Sat",
      "rate_usd": 395.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-11",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-11",
      "dow": "Sun",
      "rate_usd": 509.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-11",
      "dow": "Sun",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-11",
      "dow": "Sun",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-11",
      "dow": "Sun",
      "rate_usd": 395.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-12",
      "dow": "Mon",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-12",
      "dow": "Mon",
      "rate_usd": 649.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-12",
      "dow": "Mon",
      "rate_usd": 529.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-12",
      "dow": "Mon",
      "rate_usd": 439.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-12",
      "dow": "Mon",
      "rate_usd": 395.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-13",
      "dow": "Tue",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-13",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-13",
      "dow": "Tue",
      "rate_usd": 559.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-13",
      "dow": "Tue",
      "rate_usd": 499.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-13",
      "dow": "Tue",
      "rate_usd": 395.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-14",
      "dow": "Wed",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-14",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-14",
      "dow": "Wed",
      "rate_usd": 469.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-14",
      "dow": "Wed",
      "rate_usd": 449.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-14",
      "dow": "Wed",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-15",
      "dow": "Thu",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-15",
      "dow": "Thu",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-15",
      "dow": "Thu",
      "rate_usd": 419.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-15",
      "dow": "Thu",
      "rate_usd": 334.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-15",
      "dow": "Thu",
      "rate_usd": 323.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-16",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-16",
      "dow": "Fri",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-16",
      "dow": "Fri",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-16",
      "dow": "Fri",
      "rate_usd": 354.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-16",
      "dow": "Fri",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-17",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-17",
      "dow": "Sat",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-17",
      "dow": "Sat",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-17",
      "dow": "Sat",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-17",
      "dow": "Sat",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-18",
      "dow": "Sun",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-18",
      "dow": "Sun",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-18",
      "dow": "Sun",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-18",
      "dow": "Sun",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-18",
      "dow": "Sun",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-19",
      "dow": "Mon",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-19",
      "dow": "Mon",
      "rate_usd": 419.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-19",
      "dow": "Mon",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-19",
      "dow": "Mon",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-19",
      "dow": "Mon",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-20",
      "dow": "Tue",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-20",
      "dow": "Tue",
      "rate_usd": 459.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-20",
      "dow": "Tue",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-20",
      "dow": "Tue",
      "rate_usd": 374.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-20",
      "dow": "Tue",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-21",
      "dow": "Wed",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-21",
      "dow": "Wed",
      "rate_usd": 489.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-21",
      "dow": "Wed",
      "rate_usd": 429.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-21",
      "dow": "Wed",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-21",
      "dow": "Wed",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-22",
      "dow": "Thu",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-22",
      "dow": "Thu",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-22",
      "dow": "Thu",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-22",
      "dow": "Thu",
      "rate_usd": 334.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-22",
      "dow": "Thu",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-23",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-23",
      "dow": "Fri",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-23",
      "dow": "Fri",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-23",
      "dow": "Fri",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-23",
      "dow": "Fri",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-24",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-24",
      "dow": "Sat",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-24",
      "dow": "Sat",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-24",
      "dow": "Sat",
      "rate_usd": 364.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-24",
      "dow": "Sat",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-25",
      "dow": "Sun",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-25",
      "dow": "Sun",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-25",
      "dow": "Sun",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-25",
      "dow": "Sun",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-25",
      "dow": "Sun",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-26",
      "dow": "Mon",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-26",
      "dow": "Mon",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-26",
      "dow": "Mon",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-26",
      "dow": "Mon",
      "rate_usd": 304.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-26",
      "dow": "Mon",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-27",
      "dow": "Tue",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-27",
      "dow": "Tue",
      "rate_usd": 419.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-27",
      "dow": "Tue",
      "rate_usd": 419.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-27",
      "dow": "Tue",
      "rate_usd": 354.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-27",
      "dow": "Tue",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-28",
      "dow": "Wed",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-28",
      "dow": "Wed",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-28",
      "dow": "Wed",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-28",
      "dow": "Wed",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-28",
      "dow": "Wed",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-29",
      "dow": "Thu",
      "rate_usd": 320.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-29",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-29",
      "dow": "Thu",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-29",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-29",
      "dow": "Thu",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-30",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-30",
      "dow": "Fri",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-30",
      "dow": "Fri",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-30",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-30",
      "dow": "Fri",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-10-31",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-10-31",
      "dow": "Sat",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-10-31",
      "dow": "Sat",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-10-31",
      "dow": "Sat",
      "rate_usd": 264.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-10-31",
      "dow": "Sat",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-01",
      "dow": "Sun",
      "rate_usd": 203.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-01",
      "dow": "Sun",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-01",
      "dow": "Sun",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-01",
      "dow": "Sun",
      "rate_usd": 274.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-01",
      "dow": "Sun",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-02",
      "dow": "Mon",
      "rate_usd": 203.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-02",
      "dow": "Mon",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-02",
      "dow": "Mon",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-02",
      "dow": "Mon",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-02",
      "dow": "Mon",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-03",
      "dow": "Tue",
      "rate_usd": 203.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-03",
      "dow": "Tue",
      "rate_usd": 389.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-03",
      "dow": "Tue",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-03",
      "dow": "Tue",
      "rate_usd": 344.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-03",
      "dow": "Tue",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-04",
      "dow": "Wed",
      "rate_usd": 203.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-04",
      "dow": "Wed",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-04",
      "dow": "Wed",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-04",
      "dow": "Wed",
      "rate_usd": 294.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-04",
      "dow": "Wed",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-05",
      "dow": "Thu",
      "rate_usd": 203.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-05",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-05",
      "dow": "Thu",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-05",
      "dow": "Thu",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-05",
      "dow": "Thu",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-06",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-06",
      "dow": "Fri",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-06",
      "dow": "Fri",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-06",
      "dow": "Fri",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-06",
      "dow": "Fri",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-07",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-07",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-07",
      "dow": "Sat",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-07",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-07",
      "dow": "Sat",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-08",
      "dow": "Sun",
      "rate_usd": 203.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-08",
      "dow": "Sun",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-08",
      "dow": "Sun",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-08",
      "dow": "Sun",
      "rate_usd": 254.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-08",
      "dow": "Sun",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-09",
      "dow": "Mon",
      "rate_usd": 203.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-09",
      "dow": "Mon",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-09",
      "dow": "Mon",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-09",
      "dow": "Mon",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-09",
      "dow": "Mon",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-10",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-10",
      "dow": "Tue",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-10",
      "dow": "Tue",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-10",
      "dow": "Tue",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-10",
      "dow": "Tue",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-11",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-11",
      "dow": "Wed",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-11",
      "dow": "Wed",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-11",
      "dow": "Wed",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-11",
      "dow": "Wed",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-12",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-12",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-12",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-12",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-12",
      "dow": "Thu",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-13",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-13",
      "dow": "Fri",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-13",
      "dow": "Fri",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-13",
      "dow": "Fri",
      "rate_usd": 344.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-13",
      "dow": "Fri",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-14",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-14",
      "dow": "Sat",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-14",
      "dow": "Sat",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-14",
      "dow": "Sat",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-14",
      "dow": "Sat",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-15",
      "dow": "Sun",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-15",
      "dow": "Sun",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-15",
      "dow": "Sun",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-15",
      "dow": "Sun",
      "rate_usd": 354.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-15",
      "dow": "Sun",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-16",
      "dow": "Mon",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-16",
      "dow": "Mon",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-16",
      "dow": "Mon",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-16",
      "dow": "Mon",
      "rate_usd": 354.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-16",
      "dow": "Mon",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-17",
      "dow": "Tue",
      "rate_usd": 293.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-17",
      "dow": "Tue",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-17",
      "dow": "Tue",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-17",
      "dow": "Tue",
      "rate_usd": 344.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-17",
      "dow": "Tue",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-18",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-18",
      "dow": "Wed",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-18",
      "dow": "Wed",
      "rate_usd": 389.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-18",
      "dow": "Wed",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-18",
      "dow": "Wed",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-19",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-19",
      "dow": "Thu",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-19",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-19",
      "dow": "Thu",
      "rate_usd": 234.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-19",
      "dow": "Thu",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-20",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-20",
      "dow": "Fri",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-20",
      "dow": "Fri",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-20",
      "dow": "Fri",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-20",
      "dow": "Fri",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-21",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-21",
      "dow": "Sat",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-21",
      "dow": "Sat",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-21",
      "dow": "Sat",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-21",
      "dow": "Sat",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-22",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-22",
      "dow": "Sun",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-22",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-22",
      "dow": "Sun",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-22",
      "dow": "Sun",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-23",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-23",
      "dow": "Mon",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-23",
      "dow": "Mon",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-23",
      "dow": "Mon",
      "rate_usd": 164.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-23",
      "dow": "Mon",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-24",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-24",
      "dow": "Tue",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-24",
      "dow": "Tue",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-24",
      "dow": "Tue",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-24",
      "dow": "Tue",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-25",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-25",
      "dow": "Wed",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-25",
      "dow": "Wed",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-25",
      "dow": "Wed",
      "rate_usd": 164.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-25",
      "dow": "Wed",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-26",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-26",
      "dow": "Thu",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-26",
      "dow": "Thu",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-26",
      "dow": "Thu",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-26",
      "dow": "Thu",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-27",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-27",
      "dow": "Fri",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-27",
      "dow": "Fri",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-27",
      "dow": "Fri",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-27",
      "dow": "Fri",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-28",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-28",
      "dow": "Sat",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-28",
      "dow": "Sat",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-28",
      "dow": "Sat",
      "rate_usd": 224.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-28",
      "dow": "Sat",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-29",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-29",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-29",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-29",
      "dow": "Sun",
      "rate_usd": 224.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-29",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-11-30",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-11-30",
      "dow": "Mon",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-11-30",
      "dow": "Mon",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-11-30",
      "dow": "Mon",
      "rate_usd": 224.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-11-30",
      "dow": "Mon",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-01",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-01",
      "dow": "Tue",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-01",
      "dow": "Tue",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-01",
      "dow": "Tue",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-01",
      "dow": "Tue",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-02",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-02",
      "dow": "Wed",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-02",
      "dow": "Wed",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-02",
      "dow": "Wed",
      "rate_usd": 264.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-02",
      "dow": "Wed",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-03",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-03",
      "dow": "Thu",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-03",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-03",
      "dow": "Thu",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-03",
      "dow": "Thu",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-04",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-04",
      "dow": "Fri",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-04",
      "dow": "Fri",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-04",
      "dow": "Fri",
      "rate_usd": 314.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-04",
      "dow": "Fri",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-05",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-05",
      "dow": "Sat",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-05",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-05",
      "dow": "Sat",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-05",
      "dow": "Sat",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-06",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-06",
      "dow": "Sun",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-06",
      "dow": "Sun",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-06",
      "dow": "Sun",
      "rate_usd": 254.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-06",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-07",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-07",
      "dow": "Mon",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-07",
      "dow": "Mon",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-07",
      "dow": "Mon",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-07",
      "dow": "Mon",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-08",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-08",
      "dow": "Tue",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-08",
      "dow": "Tue",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-08",
      "dow": "Tue",
      "rate_usd": 284.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-08",
      "dow": "Tue",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-09",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-09",
      "dow": "Wed",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-09",
      "dow": "Wed",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-09",
      "dow": "Wed",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-09",
      "dow": "Wed",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-10",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-10",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-10",
      "dow": "Thu",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-10",
      "dow": "Thu",
      "rate_usd": 244.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-10",
      "dow": "Thu",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-11",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-11",
      "dow": "Fri",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-11",
      "dow": "Fri",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-11",
      "dow": "Fri",
      "rate_usd": 254.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-11",
      "dow": "Fri",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-12",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-12",
      "dow": "Sat",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-12",
      "dow": "Sat",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-12",
      "dow": "Sat",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-12",
      "dow": "Sat",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-13",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-13",
      "dow": "Sun",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-13",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-13",
      "dow": "Sun",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-13",
      "dow": "Sun",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-14",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-14",
      "dow": "Mon",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-14",
      "dow": "Mon",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-14",
      "dow": "Mon",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-14",
      "dow": "Mon",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-15",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-15",
      "dow": "Tue",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-15",
      "dow": "Tue",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-15",
      "dow": "Tue",
      "rate_usd": 224.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-15",
      "dow": "Tue",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-16",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-16",
      "dow": "Wed",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-16",
      "dow": "Wed",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-16",
      "dow": "Wed",
      "rate_usd": 234.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-16",
      "dow": "Wed",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-17",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-17",
      "dow": "Thu",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-17",
      "dow": "Thu",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-17",
      "dow": "Thu",
      "rate_usd": 214.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-17",
      "dow": "Thu",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-18",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-18",
      "dow": "Fri",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-18",
      "dow": "Fri",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-18",
      "dow": "Fri",
      "rate_usd": 244.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-18",
      "dow": "Fri",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-19",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-19",
      "dow": "Sat",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-19",
      "dow": "Sat",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-19",
      "dow": "Sat",
      "rate_usd": 244.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-19",
      "dow": "Sat",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-20",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-20",
      "dow": "Sun",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-20",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-20",
      "dow": "Sun",
      "rate_usd": 214.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-20",
      "dow": "Sun",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-21",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-21",
      "dow": "Mon",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-21",
      "dow": "Mon",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-21",
      "dow": "Mon",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-21",
      "dow": "Mon",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-22",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-22",
      "dow": "Tue",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-22",
      "dow": "Tue",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-22",
      "dow": "Tue",
      "rate_usd": 164.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-22",
      "dow": "Tue",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-23",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-23",
      "dow": "Wed",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-23",
      "dow": "Wed",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-23",
      "dow": "Wed",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-23",
      "dow": "Wed",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-24",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-24",
      "dow": "Thu",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-24",
      "dow": "Thu",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-24",
      "dow": "Thu",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-24",
      "dow": "Thu",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-25",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-25",
      "dow": "Fri",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-25",
      "dow": "Fri",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-25",
      "dow": "Fri",
      "rate_usd": 214.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-25",
      "dow": "Fri",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-26",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-26",
      "dow": "Sat",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-26",
      "dow": "Sat",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-26",
      "dow": "Sat",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-26",
      "dow": "Sat",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-27",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-27",
      "dow": "Sun",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-27",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-27",
      "dow": "Sun",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-27",
      "dow": "Sun",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-28",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-28",
      "dow": "Mon",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-28",
      "dow": "Mon",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-28",
      "dow": "Mon",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-28",
      "dow": "Mon",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-29",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-29",
      "dow": "Tue",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-29",
      "dow": "Tue",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-29",
      "dow": "Tue",
      "rate_usd": 164.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-29",
      "dow": "Tue",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-30",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-30",
      "dow": "Wed",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-30",
      "dow": "Wed",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-30",
      "dow": "Wed",
      "rate_usd": 169.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-30",
      "dow": "Wed",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2026-12-31",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2026-12-31",
      "dow": "Thu",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2026-12-31",
      "dow": "Thu",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2026-12-31",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2026-12-31",
      "dow": "Thu",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-01",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-01",
      "dow": "Fri",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-01",
      "dow": "Fri",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-01",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-01",
      "dow": "Fri",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-02",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-02",
      "dow": "Sat",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-02",
      "dow": "Sat",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-02",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-02",
      "dow": "Sat",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-03",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-03",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-03",
      "dow": "Sun",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-03",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-03",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-04",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-04",
      "dow": "Mon",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-04",
      "dow": "Mon",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-04",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-04",
      "dow": "Mon",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-05",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-05",
      "dow": "Tue",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-05",
      "dow": "Tue",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-05",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-05",
      "dow": "Tue",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-06",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-06",
      "dow": "Wed",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-06",
      "dow": "Wed",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-06",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-06",
      "dow": "Wed",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-07",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-07",
      "dow": "Thu",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-07",
      "dow": "Thu",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-07",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-07",
      "dow": "Thu",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-08",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-08",
      "dow": "Fri",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-08",
      "dow": "Fri",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-08",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-08",
      "dow": "Fri",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-09",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-09",
      "dow": "Sat",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-09",
      "dow": "Sat",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-09",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-09",
      "dow": "Sat",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-10",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-10",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-10",
      "dow": "Sun",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-10",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-10",
      "dow": "Sun",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-11",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-11",
      "dow": "Mon",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-11",
      "dow": "Mon",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-11",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-11",
      "dow": "Mon",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-12",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-12",
      "dow": "Tue",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-12",
      "dow": "Tue",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-12",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-12",
      "dow": "Tue",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-13",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-13",
      "dow": "Wed",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-13",
      "dow": "Wed",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-13",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-13",
      "dow": "Wed",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-14",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-14",
      "dow": "Thu",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-14",
      "dow": "Thu",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-14",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-14",
      "dow": "Thu",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-15",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-15",
      "dow": "Fri",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-15",
      "dow": "Fri",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-15",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-15",
      "dow": "Fri",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-16",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-16",
      "dow": "Sat",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-16",
      "dow": "Sat",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-16",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-16",
      "dow": "Sat",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-17",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-17",
      "dow": "Sun",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-17",
      "dow": "Sun",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-17",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-17",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-18",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-18",
      "dow": "Mon",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-18",
      "dow": "Mon",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-18",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-18",
      "dow": "Mon",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-19",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-19",
      "dow": "Tue",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-19",
      "dow": "Tue",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-19",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-19",
      "dow": "Tue",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-20",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-20",
      "dow": "Wed",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-20",
      "dow": "Wed",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-20",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-20",
      "dow": "Wed",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-21",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-21",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-21",
      "dow": "Thu",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-21",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-21",
      "dow": "Thu",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-22",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-22",
      "dow": "Fri",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-22",
      "dow": "Fri",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-22",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-22",
      "dow": "Fri",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-23",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-23",
      "dow": "Sat",
      "rate_usd": 159.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-23",
      "dow": "Sat",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-23",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-23",
      "dow": "Sat",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-24",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-24",
      "dow": "Sun",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-24",
      "dow": "Sun",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-24",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-24",
      "dow": "Sun",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-25",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-25",
      "dow": "Mon",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-25",
      "dow": "Mon",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-25",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-25",
      "dow": "Mon",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-26",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-26",
      "dow": "Tue",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-26",
      "dow": "Tue",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-26",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-26",
      "dow": "Tue",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-27",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-27",
      "dow": "Wed",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-27",
      "dow": "Wed",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-27",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-27",
      "dow": "Wed",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-28",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-28",
      "dow": "Thu",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-28",
      "dow": "Thu",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-28",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-28",
      "dow": "Thu",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-29",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-29",
      "dow": "Fri",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-29",
      "dow": "Fri",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-29",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-29",
      "dow": "Fri",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-30",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-30",
      "dow": "Sat",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-30",
      "dow": "Sat",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-30",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-30",
      "dow": "Sat",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-01-31",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-01-31",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-01-31",
      "dow": "Sun",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-01-31",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-01-31",
      "dow": "Sun",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-01",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-01",
      "dow": "Mon",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-01",
      "dow": "Mon",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-01",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-01",
      "dow": "Mon",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-02",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-02",
      "dow": "Tue",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-02",
      "dow": "Tue",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-02",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-02",
      "dow": "Tue",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-03",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-03",
      "dow": "Wed",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-03",
      "dow": "Wed",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-03",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-03",
      "dow": "Wed",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-04",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-04",
      "dow": "Thu",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-04",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-04",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-04",
      "dow": "Thu",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-05",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-05",
      "dow": "Fri",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-05",
      "dow": "Fri",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-05",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-05",
      "dow": "Fri",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-06",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-06",
      "dow": "Sat",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-06",
      "dow": "Sat",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-06",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-06",
      "dow": "Sat",
      "rate_usd": 209.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-07",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-07",
      "dow": "Sun",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-07",
      "dow": "Sun",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-07",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-07",
      "dow": "Sun",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-08",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-08",
      "dow": "Mon",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-08",
      "dow": "Mon",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-08",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-08",
      "dow": "Mon",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-09",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-09",
      "dow": "Tue",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-09",
      "dow": "Tue",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-09",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-09",
      "dow": "Tue",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-10",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-10",
      "dow": "Wed",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-10",
      "dow": "Wed",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-10",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-10",
      "dow": "Wed",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-11",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-11",
      "dow": "Thu",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-11",
      "dow": "Thu",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-11",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-11",
      "dow": "Thu",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-12",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-12",
      "dow": "Fri",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-12",
      "dow": "Fri",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-12",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-12",
      "dow": "Fri",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-13",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-13",
      "dow": "Sat",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-13",
      "dow": "Sat",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-13",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-13",
      "dow": "Sat",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-14",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-14",
      "dow": "Sun",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-14",
      "dow": "Sun",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-14",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-14",
      "dow": "Sun",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-15",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-15",
      "dow": "Mon",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-15",
      "dow": "Mon",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-15",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-15",
      "dow": "Mon",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-16",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-16",
      "dow": "Tue",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-16",
      "dow": "Tue",
      "rate_usd": 199.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-16",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-16",
      "dow": "Tue",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-17",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-17",
      "dow": "Wed",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-17",
      "dow": "Wed",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-17",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-17",
      "dow": "Wed",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-18",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-18",
      "dow": "Thu",
      "rate_usd": 179.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-18",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-18",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-18",
      "dow": "Thu",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-19",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-19",
      "dow": "Fri",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-19",
      "dow": "Fri",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-19",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-19",
      "dow": "Fri",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-20",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-20",
      "dow": "Sat",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-20",
      "dow": "Sat",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-20",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-20",
      "dow": "Sat",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-21",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-21",
      "dow": "Sun",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-21",
      "dow": "Sun",
      "rate_usd": 249.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-21",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-21",
      "dow": "Sun",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-22",
      "dow": "Mon",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-22",
      "dow": "Mon",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-22",
      "dow": "Mon",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-22",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-22",
      "dow": "Mon",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-23",
      "dow": "Tue",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-23",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-23",
      "dow": "Tue",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-23",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-23",
      "dow": "Tue",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-24",
      "dow": "Wed",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-24",
      "dow": "Wed",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-24",
      "dow": "Wed",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-24",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-24",
      "dow": "Wed",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-25",
      "dow": "Thu",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-25",
      "dow": "Thu",
      "rate_usd": 189.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-25",
      "dow": "Thu",
      "rate_usd": 219.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-25",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-25",
      "dow": "Thu",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-26",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-26",
      "dow": "Fri",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-26",
      "dow": "Fri",
      "rate_usd": 229.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-26",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-26",
      "dow": "Fri",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-27",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-27",
      "dow": "Sat",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-27",
      "dow": "Sat",
      "rate_usd": 269.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-27",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-27",
      "dow": "Sat",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-02-28",
      "dow": "Sun",
      "rate_usd": 176.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-02-28",
      "dow": "Sun",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-02-28",
      "dow": "Sun",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-02-28",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-02-28",
      "dow": "Sun",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-01",
      "dow": "Mon",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-01",
      "dow": "Mon",
      "rate_usd": 439.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-01",
      "dow": "Mon",
      "rate_usd": 389.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-01",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-01",
      "dow": "Mon",
      "rate_usd": 395.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-02",
      "dow": "Tue",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-02",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-02",
      "dow": "Tue",
      "rate_usd": 429.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-02",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-02",
      "dow": "Tue",
      "rate_usd": 395.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-03",
      "dow": "Wed",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-03",
      "dow": "Wed",
      "rate_usd": 439.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-03",
      "dow": "Wed",
      "rate_usd": 419.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-03",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-03",
      "dow": "Wed",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-04",
      "dow": "Thu",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-04",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-04",
      "dow": "Thu",
      "rate_usd": 299.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-04",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-04",
      "dow": "Thu",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-05",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-05",
      "dow": "Fri",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-05",
      "dow": "Fri",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-05",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-05",
      "dow": "Fri",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-06",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-06",
      "dow": "Sat",
      "rate_usd": 239.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-06",
      "dow": "Sat",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-06",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-06",
      "dow": "Sat",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-07",
      "dow": "Sun",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-07",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "no_flex"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-07",
      "dow": "Sun",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-07",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-07",
      "dow": "Sun",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-08",
      "dow": "Mon",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-08",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-08",
      "dow": "Mon",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-08",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-08",
      "dow": "Mon",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-09",
      "dow": "Tue",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-09",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-09",
      "dow": "Tue",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-09",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-09",
      "dow": "Tue",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-10",
      "dow": "Wed",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-10",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-10",
      "dow": "Wed",
      "rate_usd": 419.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-10",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-10",
      "dow": "Wed",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-11",
      "dow": "Thu",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-11",
      "dow": "Thu",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-11",
      "dow": "Thu",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-11",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-11",
      "dow": "Thu",
      "rate_usd": 368.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-12",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-12",
      "dow": "Fri",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-12",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-12",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-12",
      "dow": "Fri",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-13",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-13",
      "dow": "Sat",
      "rate_usd": 319.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-13",
      "dow": "Sat",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-13",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-13",
      "dow": "Sat",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-14",
      "dow": "Sun",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-14",
      "dow": "Sun",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-14",
      "dow": "Sun",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-14",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-14",
      "dow": "Sun",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-15",
      "dow": "Mon",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-15",
      "dow": "Mon",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-15",
      "dow": "Mon",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-15",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-15",
      "dow": "Mon",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-16",
      "dow": "Tue",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-16",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-16",
      "dow": "Tue",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-16",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-16",
      "dow": "Tue",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-17",
      "dow": "Wed",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-17",
      "dow": "Wed",
      "rate_usd": 409.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-17",
      "dow": "Wed",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-17",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-17",
      "dow": "Wed",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-18",
      "dow": "Thu",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-18",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-18",
      "dow": "Thu",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-18",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-18",
      "dow": "Thu",
      "rate_usd": 368.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-19",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-19",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-19",
      "dow": "Fri",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-19",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-19",
      "dow": "Fri",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-20",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-20",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-20",
      "dow": "Sat",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-20",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-20",
      "dow": "Sat",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-21",
      "dow": "Sun",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-21",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-21",
      "dow": "Sun",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-21",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-21",
      "dow": "Sun",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-22",
      "dow": "Mon",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-22",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-22",
      "dow": "Mon",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-22",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-22",
      "dow": "Mon",
      "rate_usd": 368.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-23",
      "dow": "Tue",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-23",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-23",
      "dow": "Tue",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-23",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-23",
      "dow": "Tue",
      "rate_usd": 395.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-24",
      "dow": "Wed",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-24",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-24",
      "dow": "Wed",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-24",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-24",
      "dow": "Wed",
      "rate_usd": 359.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-25",
      "dow": "Thu",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-25",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-25",
      "dow": "Thu",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-25",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-25",
      "dow": "Thu",
      "rate_usd": 368.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-26",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-26",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-26",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-26",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-26",
      "dow": "Fri",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-27",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-27",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-27",
      "dow": "Sat",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-27",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-27",
      "dow": "Sat",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-28",
      "dow": "Sun",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-28",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-28",
      "dow": "Sun",
      "rate_usd": 289.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-28",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-28",
      "dow": "Sun",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-29",
      "dow": "Mon",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-29",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-29",
      "dow": "Mon",
      "rate_usd": 369.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-29",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-29",
      "dow": "Mon",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-30",
      "dow": "Tue",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-30",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-30",
      "dow": "Tue",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-30",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-30",
      "dow": "Tue",
      "rate_usd": 395.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-03-31",
      "dow": "Wed",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-03-31",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-03-31",
      "dow": "Wed",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-03-31",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-03-31",
      "dow": "Wed",
      "rate_usd": 368.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-01",
      "dow": "Thu",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-01",
      "dow": "Thu",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-01",
      "dow": "Thu",
      "rate_usd": 459.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-01",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-01",
      "dow": "Thu",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-02",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-02",
      "dow": "Fri",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-02",
      "dow": "Fri",
      "rate_usd": 459.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-02",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-02",
      "dow": "Fri",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-03",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-03",
      "dow": "Sat",
      "rate_usd": 309.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-03",
      "dow": "Sat",
      "rate_usd": 459.0,
      "availability_status": "available"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-03",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-03",
      "dow": "Sat",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-04",
      "dow": "Sun",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-04",
      "dow": "Sun",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-04",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-04",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-04",
      "dow": "Sun",
      "rate_usd": 329.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-05",
      "dow": "Mon",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-05",
      "dow": "Mon",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-05",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-05",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-05",
      "dow": "Mon",
      "rate_usd": 386.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-06",
      "dow": "Tue",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-06",
      "dow": "Tue",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-06",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-06",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-06",
      "dow": "Tue",
      "rate_usd": 395.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-07",
      "dow": "Wed",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-07",
      "dow": "Wed",
      "rate_usd": 399.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-07",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-07",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-07",
      "dow": "Wed",
      "rate_usd": 368.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-08",
      "dow": "Thu",
      "rate_usd": 356.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-08",
      "dow": "Thu",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-08",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-08",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-08",
      "dow": "Thu",
      "rate_usd": 368.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-09",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-09",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-09",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-09",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-09",
      "dow": "Fri",
      "rate_usd": 349.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-10",
      "dow": "Sat",
      "rate_usd": 833.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-10",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-10",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-10",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-10",
      "dow": "Sat",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-11",
      "dow": "Sun",
      "rate_usd": 833.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-11",
      "dow": "Sun",
      "rate_usd": 339.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-11",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-11",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-11",
      "dow": "Sun",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-12",
      "dow": "Mon",
      "rate_usd": 833.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-12",
      "dow": "Mon",
      "rate_usd": 439.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-12",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-12",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-12",
      "dow": "Mon",
      "rate_usd": 368.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-13",
      "dow": "Tue",
      "rate_usd": 833.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-13",
      "dow": "Tue",
      "rate_usd": 439.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-13",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-13",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-13",
      "dow": "Tue",
      "rate_usd": 395.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-14",
      "dow": "Wed",
      "rate_usd": 833.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-14",
      "dow": "Wed",
      "rate_usd": 439.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-14",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-14",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-14",
      "dow": "Wed",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-15",
      "dow": "Thu",
      "rate_usd": 833.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-15",
      "dow": "Thu",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-15",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-15",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-15",
      "dow": "Thu",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-16",
      "dow": "Fri",
      "rate_usd": 833.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-16",
      "dow": "Fri",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-16",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-16",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-16",
      "dow": "Fri",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-17",
      "dow": "Sat",
      "rate_usd": 833.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-17",
      "dow": "Sat",
      "rate_usd": 279.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-17",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-17",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-17",
      "dow": "Sat",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-18",
      "dow": "Sun",
      "rate_usd": 833.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-18",
      "dow": "Sun",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-18",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-18",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-18",
      "dow": "Sun",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-19",
      "dow": "Mon",
      "rate_usd": 410.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-19",
      "dow": "Mon",
      "rate_usd": 379.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-19",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-19",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-19",
      "dow": "Mon",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-20",
      "dow": "Tue",
      "rate_usd": 410.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-20",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-20",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-20",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-20",
      "dow": "Tue",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-21",
      "dow": "Wed",
      "rate_usd": 410.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-21",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-21",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-21",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-21",
      "dow": "Wed",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-22",
      "dow": "Thu",
      "rate_usd": 410.0,
      "availability_status": "available"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-22",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-22",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-22",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-22",
      "dow": "Thu",
      "rate_usd": 494.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-23",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-23",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-23",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-23",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-23",
      "dow": "Fri",
      "rate_usd": 494.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-24",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-24",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-24",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-24",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-24",
      "dow": "Sat",
      "rate_usd": 494.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-25",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-25",
      "dow": "Sun",
      "rate_usd": 259.0,
      "availability_status": "available"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-25",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-25",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-25",
      "dow": "Sun",
      "rate_usd": 494.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-26",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-26",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-26",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-26",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-26",
      "dow": "Mon",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-27",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-27",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-27",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-27",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-27",
      "dow": "Tue",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-28",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-28",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-28",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-28",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-28",
      "dow": "Wed",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-29",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-29",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-29",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-29",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-29",
      "dow": "Thu",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-04-30",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-04-30",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-04-30",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-04-30",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-04-30",
      "dow": "Fri",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-01",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-01",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-01",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-01",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-01",
      "dow": "Sat",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-02",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-02",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-02",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-02",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-02",
      "dow": "Sun",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-03",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-03",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-03",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-03",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-03",
      "dow": "Mon",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-04",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-04",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-04",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-04",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-04",
      "dow": "Tue",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-05",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-05",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-05",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-05",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-05",
      "dow": "Wed",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-06",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-06",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-06",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-06",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-06",
      "dow": "Thu",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-07",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-07",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-07",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-07",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-07",
      "dow": "Fri",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-08",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-08",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-08",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-08",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-08",
      "dow": "Sat",
      "rate_usd": 377.0,
      "availability_status": "available"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-09",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-09",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-09",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-09",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-09",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-10",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-10",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-10",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-10",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-10",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-11",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-11",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-11",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-11",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-11",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-12",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-12",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-12",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-12",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-12",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-13",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-13",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-13",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-13",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-13",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-14",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-14",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-14",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-14",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-14",
      "dow": "Fri",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-15",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-15",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-15",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-15",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-15",
      "dow": "Sat",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-16",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-16",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-16",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-16",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-16",
      "dow": "Sun",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-17",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-17",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-17",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-17",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-17",
      "dow": "Mon",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-18",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-18",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-18",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-18",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-18",
      "dow": "Tue",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-19",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-19",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-19",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-19",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-19",
      "dow": "Wed",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "aka_white_house",
      "arrival_date": "2027-05-20",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_downtown",
      "arrival_date": "2027-05-20",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    },
    {
      "property": "ri_dupont_circle",
      "arrival_date": "2027-05-20",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_foggy_bottom",
      "arrival_date": "2027-05-20",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "not_loaded"
    },
    {
      "property": "ri_national_mall",
      "arrival_date": "2027-05-20",
      "dow": "Thu",
      "rate_usd": null,
      "availability_status": "sold_out"
    }
  ]
};
