import { Store, Order, UserProfile } from './types';

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Jane Cooper',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArJoE53N4c-5W3-78CaZOLR_pGSKZ4lWeA-dpfw0PjUi0IynF_fEBuYlHdQN-FSngDOJOXOr3jyD7GU_JJToGKjRi2Qu9llFalxLOzKx37TprswAT6P61YHUEvm5I9LTEn1K6dNGzWQwvvtEUpx0-lq6UrvsqGr-AJaq5KtQwKbHcxmdWIQ6zYZYTCIDpTL2nSN_xzf9yJ-PpX5Z2QFWTKNKrnud2ApWDVzFhBoGsJj2fUHOgwgwI',
  isPremium: true,
  phone: '98765 43210',
  ordersThisMonth: 24,
  savedWithPerks: '$12.5k'
};

export const STORES: Store[] = [
  {
    id: 'freshmart',
    name: 'FreshMart',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4Z9znyAPZVUWzBXB77blKMRBf7B4wHsCNhgxVzpG3VJZ25iIDLBaWYxB-0KTBsSr_tcR_U4llP2J7gmUy-ivA8DlYW9-4q02pRkFrTtcmcmxAtCKtffwh68Gdf85cDgoR9A6-OBs-R89sxSxN6ORogkTs-9NtIyOCQ-gY1kvLvwZn3Zx_yp4Wsy2eX28ArnCWb-gSlxWKOiYSEpRwxFiN5xxP99YSZ2Zqi8nkRDY5W4aFWDJl5F0',
    distance: '1.2 km away',
    deliveryTime: '30-45 mins',
    isDefault: true,
    currency: '₹',
    products: [
      {
        id: 'fm-strawberries',
        name: 'Fresh Garden Strawberries',
        brand: 'Organic Farm',
        category: 'Fruits & Vegetables',
        price: 120,
        unit: '250g pack',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVVtUm36N6tF-JfeUyDZ7dDh4keV0tB3pGuLUXf9asVIumAmiS-m3od9S_Yu8ovlBtt6_SoIGIJETjKhgy8ilSRIs_smaijz6ib_SAuwu0lj_e0i4r8o0tozg2iAocyNEGccR1xeFaLH-Ey2r6fuyBtOjOupgugZXuIHpGIAmRH6UE4R42SOkI44qsAU1sW_DgZpn0hr6PjyQEGddwwSxjBt8cQ53aJ6v8d4oshOfuk01bgFa3d8Q'
      },
      {
        id: 'fm-milk',
        name: 'Homogenized Whole Milk',
        brand: 'Dairy Pure',
        category: 'Dairy & Eggs',
        price: 65,
        unit: '1L bottle',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaASE78oDgKksQDOQY-kMgAPLfm8EDbgyL-CHcFhJSu3MwnmUjirrBlW8l4N3wEFSPDDi-zfiPSIF_p-hepxRgGBL5LXkeJ_dTSfvZVCdgs1bLDef97nmLu-aPB_nsPr78YjNoWTv0MP0wGr8eitG6Za9dZO4s5cv023MX8DJ5tsWWGrDa3Wy2uT0JXSNgUwsTxvn5nOWgJhmBopxVpMRBlDDSJ6xTJPCzvVRTbdeqQ4U4NHzH0-w'
      },
      {
        id: 'fm-peppers',
        name: 'Tri-Color Bell Peppers',
        brand: 'Veggies Direct',
        category: 'Fruits & Vegetables',
        price: 180,
        unit: '500g pack',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVn2ANwsGwOvhRniNHBI8ZAtQhFZxQQwSKVfhaKGPRRXGXlPcFraA8dJFgQbLxdD3nNMZYuZ84nqft0ku-XqMmxzwIXlRrURA8WQbuxgo_ynow4Nf46IE0WRpH6V6eLegIy-x7o2ZWSEndIhL-auetUnbpRgyloB3f0uBrHe7c4f9Iq8G8foHmpYXEJG3Jqk7bkZa-fvRqkr0HeGQfYIejbPpK8Aboz8YtAA7sbTkqORzJRwBrVAs'
      },
      {
        id: 'fm-nuts',
        name: 'Roasted Salted Nut Mix',
        brand: 'NutriBite',
        category: 'Snacks',
        price: 320,
        unit: '200g pouch',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOmZjli9okeu_80kn8tYPng4zFufuXV33ChGXZ7dNu8zWkldbw1jcYDSiR34rKYjtHVSooyn_W4Pj16hqHLA_hBxgfNRVCsQ5dUqQT_XyJ8ax8d9AelBrERp6EAbM6qVJ1ek-0VDYbrIrq5CtRMaI3So-wY61HbiL3gSW64mfNkgrbLfcA_OLFrWXSXLAsdSGBKaZEMQ4ohR2x_bFiPfPbCslmEcSXbW3KwwxbDbqrq2eCuB3yQA4'
      }
    ]
  },
  {
    id: 'citygrocers',
    name: 'City Grocers',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEvIvnF4glNYm9kmzR5w7CEjxiZ1OGkK4CcgVe5oImpodNawosRzM1Wsf3kiwMm1Dwp2C9NogOgr0uaZBUmSUZTH0YHvhBD5A250FqLIJaQE05k3ifAixvDVDmTCmum5nggJfhb2Z7qV552BEdN6iRZeCk93DQ5ALYxLj59MAy1B5PQivV3BvyvUlLTXCkwt2hbMtNvxE1tcOT5d7YVV0W7nsAoNTg50gstr-N15xWS5fiGEeC6mM',
    distance: '2.5 km away',
    deliveryTime: '20-35 mins',
    currency: '$',
    products: [
      {
        id: 'cg-tomatoes',
        name: 'Organic Vine Tomatoes',
        brand: 'Organic Farm',
        category: 'Fruits & Vegetables',
        price: 4.50,
        unit: '1kg pack',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBh-1gCbvFpRTd8J4cVe2W-oOwbpBKcEazMkh-YvGEfSv9tdp7THxVsCTZpx2j6xEexyNA0o9IQx5_Fe6K0o3_bsDB4Xd7GiYW5kDuV-cDLYDBY3frk6O1cmuYv6jSh4O-RvRz0iSlUJxqq8usijKefFdBQkrczVCrlwz-iavHFC4wQ36TylrNbOZKK4k6ERey3kmRH8OWozYz7oNXGFmM3ZMDJYMU-VDRFQrkvqAhDXxKyvJWlgm8'
      },
      {
        id: 'cg-milk',
        name: 'Premium Organic Milk',
        brand: 'Dairy Pure',
        category: 'Dairy & Eggs',
        price: 3.25,
        unit: '1L Bottle',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG10q4WAlwTdx3KvEKdmi3hD-bt2gY91GzDiormWuPmv8nwohfd5xwYkoFGKf7-uAlb855VFe7skb3FsN7wjwnG1uKV_csCrG5vWRrrEXjCQcDzoDIQTKvj8PYVJbDBZFSXswZF7Kcnn9IeI9vH-XDAn54O_G53IYOv9hmiyi59hLymslys4u_-ifIWxXQIv4rE1V1a-m2EvQdXogopsxG30EUAMIre4bCgND1vs21of5n9Jw80_A'
      },
      {
        id: 'cg-avocados',
        name: 'Organic Avocados',
        brand: 'Veggies Direct',
        category: 'Fruits & Vegetables',
        price: 5.95,
        unit: 'Pack of 3',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYYDy7JoBOXTt6ezJ-nVFKwUt5eJ2ZBoz2ePbeZorjAAPxntRV0as7ywegZOekVXB2rXvT7PwtKG4XFge4RtsmpTD5xKe0yEfm9vVjI8nfeqBZeDw1K2FRVmmzchxt4oVC5tZIPxk4DFAZ6MI1EbdQDTVpYALip6ZYWa25nUfL8YTW6WROpN-WnydfBGahvkon182mCHcbjCzdfJDpawZHjaq_DKavPlOlIxcRttYdLyOXWbiRVVk'
      }
    ]
  },
  {
    id: 'organicoasis',
    name: 'Organic Oasis',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAd5VhmHaE2ZF-rp7kZSIWgthvMQbmFyNgRRMp0dxE4Brc-Hycpe_IhUOH9upBmahy-ftKw9f_JjWfZsXJg65dW7TrCbLF6f0ZvfcN09G7j4u5pmD6X9uDawyeIBLo_v3WqUNw7uaYdoFFMmicBHR7a9IWoWuDiBAPjuzQkUMsVPTCxYmlU4LB2gKcuWKEJbpwy3qM1QoQMTx5XiZkcDAeUb1DqIIb86eC50URu_sRRDqmk3kILeLk',
    distance: '3.8 km away',
    deliveryTime: '45-60 mins',
    currency: '₹',
    products: [
      {
        id: 'oo-avocados',
        name: 'Imported Hass Avocados',
        brand: 'Organic Oasis',
        category: 'Fruits & Vegetables',
        price: 240,
        unit: 'Pack of 3',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYYDy7JoBOXTt6ezJ-nVFKwUt5eJ2ZBoz2ePbeZorjAAPxntRV0as7ywegZOekVXB2rXvT7PwtKG4XFge4RtsmpTD5xKe0yEfm9vVjI8nfeqBZeDw1K2FRVmmzchxt4oVC5tZIPxk4DFAZ6MI1EbdQDTVpYALip6ZYWa25nUfL8YTW6WROpN-WnydfBGahvkon182mCHcbjCzdfJDpawZHjaq_DKavPlOlIxcRttYdLyOXWbiRVVk'
      }
    ]
  },
  {
    id: 'valueplus',
    name: 'Value Plus',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAn_l8mM2ytgLowczYovqh_try0ZV-tkga_Jifbd4Ljgxfp3Nd_M16P2JR7o4VAN7B5nAVjMPgjOVnVCwIuBacj735elDpRFrElhXBk1QICz8KbHFvy-AYoiOohVZT7LlJAZG52AtKJsl_t31JI-MEDvQMaa3EvlUNO_Hk2dJX8heiugQBTeADIrQFB-3fd_hlDmfDBZmNF5krAZ0RlggUSLtnOXby3WuEO7kxML0Vqw-yGGoXBL20',
    distance: '4.1 km away',
    deliveryTime: '35-50 mins',
    currency: '₹',
    products: [
      {
        id: 'vp-strawberries',
        name: 'Budget Strawberries',
        brand: 'Value Farm',
        category: 'Fruits & Vegetables',
        price: 99,
        unit: '200g pack',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVVtUm36N6tF-JfeUyDZ7dDh4keV0tB3pGuLUXf9asVIumAmiS-m3od9S_Yu8ovlBtt6_SoIGIJETjKhgy8ilSRIs_smaijz6ib_SAuwu0lj_e0i4r8o0tozg2iAocyNEGccR1xeFaLH-Ey2r6fuyBtOjOupgugZXuIHpGIAmRH6UE4R42SOkI44qsAU1sW_DgZpn0hr6PjyQEGddwwSxjBt8cQ53aJ6v8d4oshOfuk01bgFa3d8Q'
      }
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'DS-882194',
    storeId: 'citygrocers',
    storeName: 'City Grocers',
    storeLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEvIvnF4glNYm9kmzR5w7CEjxiZ1OGkK4CcgVe5oImpodNawosRzM1Wsf3kiwMm1Dwp2C9NogOgr0uaZBUmSUZTH0YHvhBD5A250FqLIJaQE05k3ifAixvDVDmTCmum5nggJfhb2Z7qV552BEdN6iRZeCk93DQ5ALYxLj59MAy1B5PQivV3BvyvUlLTXCkwt2hbMtNvxE1tcOT5d7YVV0W7nsAoNTg50gstr-N15xWS5fiGEeC6mM',
    date: 'Oct 24, 2023',
    currency: '$',
    items: [
      {
        storeId: 'citygrocers',
        currency: '$',
        product: {
          id: 'cg-tomatoes',
          name: 'Organic Vine Tomatoes',
          brand: 'Organic Farm',
          category: 'Fruits & Vegetables',
          price: 4.50,
          unit: '2kg',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuhvq6ficwuOFpwr-9_c_jH_SaoIXJXnJNMWQ44nuEf-cX3z6Fu8t697iiC3VMBQEwlv7g8PRTwlQOPkhy9OGhaEyf2nDhxh72xy2cs6-0N3_EtiVgtUk6XNx_jnjnR5p0vCCbe7TvsptkIgSr1HmhUJ3aUV2iWwYAsznyqJYZ8WAfcDgVmrlSwqBamKE6zxodKrjSIe97yDv6GJcagvfFZQknOpafF7NP6CZY5W7GTZtkDLxG1aM'
        },
        quantity: 2
      },
      {
        storeId: 'citygrocers',
        currency: '$',
        product: {
          id: 'cg-milk',
          name: 'Premium Organic Milk',
          brand: 'Dairy Pure',
          category: 'Dairy & Eggs',
          price: 3.50,
          unit: '1L • Whole',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAO3lkp51O-yPDU6EU5QwUTPxs0pba9bHwPIZo87Y5XXYKnxvhz7R3nQkm-bhts12yysdW4QBiNUV8WMyxKCbuVBdE3Lc8VX--KGN8H8iCkiTayDJ53642ERv1_N3fn9fheA-T9pwqjeKKXrMJtytezeYYkcYBAj6JV7US_do3skPO62Ebz7u1IqVlZETEM92FBdY9MzlYldFDrBtYs4TiZ-evO5-OMQVzcO4RKH1dXx6EVyk1LAHk'
        },
        quantity: 1
      },
      {
        storeId: 'citygrocers',
        currency: '$',
        product: {
          id: 'cg-avocados',
          name: 'Organic Avocados',
          brand: 'Veggies Direct',
          category: 'Fruits & Vegetables',
          price: 5.95,
          unit: 'Pack of 3',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYYDy7JoBOXTt6ezJ-nVFKwUt5eJ2ZBoz2ePbeZorjAAPxntRV0as7ywegZOekVXB2rXvT7PwtKG4XFge4RtsmpTD5xKe0yEfm9vVjI8nfeqBZeDw1K2FRVmmzchxt4oVC5tZIPxk4DFAZ6MI1EbdQDTVpYALip6ZYWa25nUfL8YTW6WROpN-WnydfBGahvkon182mCHcbjCzdfJDpawZHjaq_DKavPlOlIxcRttYdLyOXWbiRVVk'
        },
        quantity: 1
      }
    ],
    subtotal: 18.45,
    deliveryFee: 2.99,
    discount: 1.85,
    total: 19.59,
    status: 'Delivered',
    deliveryAddress: {
      label: 'Home',
      line1: '824 W. Superior St., Apt 4B',
      line2: 'Chicago, IL 60622'
    },
    paymentMethod: 'VISA Ending in •••• 4242',
    deliverySlot: 'Today 02:45 PM',
    driverName: 'Michael J.',
    droppedOffLocation: 'Front porch, as requested.'
  },
  {
    id: 'DS-482910',
    storeId: 'freshmart',
    storeName: 'FreshMart',
    storeLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAh8TCkVTcWgB8yeUloImZcRfpNqmyMVvWHGCrKFBlrlGa6JCauLwOp-9UDvgZTKGzQYVYfH3guN_IE8I6amtJZ7A_wMwq0uoNXTvSypspXYeE_v3BP7N7G_7mutL8YjSbQvzUgRX1ag8TUsHc8xmslnraIMqAHvUHb2wG2sLw2Pg2IRlvBCS3QTKZIIY659lrltabA7hSk1ryHP9kH8eC7jrnzZKggcH7OdiOMvvvhphriwfXkKIg',
    date: 'Oct 12, 2023',
    currency: '₹',
    items: [
      {
        storeId: 'freshmart',
        currency: '₹',
        product: {
          id: 'fm-peppers',
          name: 'Tri-Color Bell Peppers',
          brand: 'Veggies Direct',
          category: 'Fruits & Vegetables',
          price: 180,
          unit: '500g pack',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVn2ANwsGwOvhRniNHBI8ZAtQhFZxQQwSKVfhaKGPRRXGXlPcFraA8dJFgQbLxdD3nNMZYuZ84nqft0ku-XqMmxzwIXlRrURA8WQbuxgo_ynow4Nf46IE0WRpH6V6eLegIy-x7o2ZWSEndIhL-auetUnbpRgyloB3f0uBrHe7c4f9Iq8G8foHmpYXEJG3Jqk7bkZa-fvRqkr0HeGQfYIejbPpK8Aboz8YtAA7sbTkqORzJRwBrVAs'
        },
        quantity: 2
      }
    ],
    subtotal: 810.50,
    deliveryFee: 40.00,
    discount: 10.00,
    total: 840.50,
    status: 'Delivered',
    deliveryAddress: {
      label: 'Home',
      line1: '123 Main St, Apt 4B, West Village',
      line2: 'New York, NY 10014'
    },
    paymentMethod: 'UPI (Google Pay)',
    deliverySlot: 'Oct 12, 11:30 AM'
  },
  {
    id: 'DS-294029',
    storeId: 'organicoasis',
    storeName: 'Organic Oasis',
    storeLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDG0WTLY9hAp8qo-F1qx0xuhamX2-OhS3TCem9aG9hPLwhuRkMYWxPm1eBJqRtu_olyA1NxgVhtMg6Tl5M2djLffHf-7fc2xiROguvM9eTF14NPaTslMJfu-jxyBpzxO0W5jsLeGrviUPzL8jU9ZhulDDh6zp-GwqnifG_8h5CWA6dOiNM33Ki5u6AlRePqImQtnYpK_-MBINz8XSViBlwjAp5GvWQUIB8dhieNE6A_fdNoOXDNK-w',
    date: 'Oct 08, 2023',
    currency: '₹',
    items: [
      {
        storeId: 'organicoasis',
        currency: '₹',
        product: {
          id: 'oo-avocados',
          name: 'Imported Hass Avocados',
          brand: 'Organic Oasis',
          category: 'Fruits & Vegetables',
          price: 240,
          unit: 'Pack of 3',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYYDy7JoBOXTt6ezJ-nVFKwUt5eJ2ZBoz2ePbeZorjAAPxntRV0as7ywegZOekVXB2rXvT7PwtKG4XFge4RtsmpTD5xKe0yEfm9vVjI8nfeqBZeDw1K2FRVmmzchxt4oVC5tZIPxk4DFAZ6MI1EbdQDTVpYALip6ZYWa25nUfL8YTW6WROpN-WnydfBGahvkon182mCHcbjCzdfJDpawZHjaq_DKavPlOlIxcRttYdLyOXWbiRVVk'
        },
        quantity: 5
      }
    ],
    subtotal: 1200.00,
    deliveryFee: 50.00,
    discount: 0.00,
    total: 1250.00,
    status: 'Delivered',
    deliveryAddress: {
      label: 'Home',
      line1: '123 Main St, Apt 4B, West Village',
      line2: 'New York, NY 10014'
    },
    paymentMethod: 'UPI (PhonePe)',
    deliverySlot: 'Oct 08, 04:15 PM'
  },
  {
    id: 'DS-103940',
    storeId: 'quickpick',
    storeName: 'QuickPick Store',
    storeLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDU1NgJKVdN6QPqGdJqVegtINuryO5Rf5Cz2jcuvGj6c8BDbovS-vdEcdZbnFQ4QVO4h067mlOyMBrH6aFUjFvRt3xTqqSOziP5Vj7yLgPW-8ORfu8TBXLUMU-4QDiR3ZPCNQu-Nyf5xWk04oRo5rCemKr_37h1WFRxZtOQspLpHhlFnU9-BPBFnoZoRPlo1CK7gfk4GrdXgroiimV-iWd6PGEFNoJXukEYDqXI1zE16Bn0zwc4AG0',
    date: 'Oct 05, 2023',
    currency: '₹',
    items: [],
    subtotal: 400.00,
    deliveryFee: 50.00,
    discount: 0.00,
    total: 450.00,
    status: 'Cancelled',
    deliveryAddress: {
      label: 'Home',
      line1: '123 Main St, Apt 4B, West Village',
      line2: 'New York, NY 10014'
    },
    paymentMethod: 'Cash on Delivery',
    deliverySlot: 'Oct 05, 01:00 PM'
  },
  {
    id: 'DS-029482',
    storeId: 'dailyneeds',
    storeName: 'Daily Needs',
    storeLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXt-CkXyhV7CbyGjUHbQavefN7NnS-ZuUvgRh-miVOoKZnFhRfktUPEJtW6Jmr4mfVkPlgaP6JprH_yDHlkCtyrJcezLaGn-Qk0Ee5B9UMaupKXFeTnWX7N9zEOvST-ZgmdcbxheGACHgUxedOXYCxSB_qoOCnuDc-lONE1QIEiQrnFbens01pgJ1y1O02w8ZfeMgANYpLtePOFXBdt3SBu1piNHa61vl-rq0g7xRVI2l-gys5RuM',
    date: 'Sep 28, 2023',
    currency: '₹',
    items: [],
    subtotal: 290.75,
    deliveryFee: 30.00,
    discount: 0.00,
    total: 320.75,
    status: 'Delivered',
    deliveryAddress: {
      label: 'Home',
      line1: '123 Main St, Apt 4B, West Village',
      line2: 'New York, NY 10014'
    },
    paymentMethod: 'Cash on Delivery',
    deliverySlot: 'Sep 28, 10:45 AM'
  }
];
