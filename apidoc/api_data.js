define({ "api": [
  {
    "type": "post",
    "url": "/api/app/address/add",
    "title": "Add Address",
    "version": "1.0.0",
    "name": "Add_Address",
    "group": "Address",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "name",
            "description": "<p>Name.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "city",
            "description": "<p>City.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "address",
            "description": "<p>Address.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "postalCode",
            "description": "<p>Postal Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-addAddress-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"city\":\"city\",\"name\":\"name\", \"address\": \"jaipur\", \"postalCode\": \"302020\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/AddressController.ts",
    "groupTitle": "Address"
  },
  {
    "type": "get",
    "url": "/api/app/address/get",
    "title": "Get Addresses",
    "version": "1.0.0",
    "name": "Get_Addresses",
    "group": "Address",
    "filename": "src/controllers/User/AddressController.ts",
    "groupTitle": "Address"
  },
  {
    "type": "get",
    "url": "/api/common/designer-products-services",
    "title": "Get Designer Products And Services",
    "version": "1.0.0",
    "name": "DesignerProductsAndServices",
    "group": "App-Common",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "Number",
            "optional": false,
            "field": "page",
            "description": "<p>The page number to fetch (default is 1).</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": false,
            "field": "limit",
            "description": "<p>The number of items per page (default is 10).</p>"
          }
        ]
      }
    },
    "success": {
      "examples": [
        {
          "title": "Success-Response:",
          "content": "{\n  \"status\": 200,\n  \"statusText\": \"SUCCESS\",\n  \"message\": \"Designer products and services list\",\n  \"data\": {\n    \"products\": [ ... ], // List of designer products\n    \"services\": [ ... ]  // List of designer services\n  },\n  \"exeTime\": 118193\n}",
          "type": "json"
        },
        {
          "title": "Success-Response (Single Product/Service Detail):",
          "content": "{\n  \"status\": 200,\n  \"statusText\": \"SUCCESS\",\n  \"message\": \"Designer products and services list\",\n  \"data\": {\n    \"products\": [{ \"_id\": \"123\", \"name\": \"Product Name\", ... }] // If fetching a specific product\n  },\n  \"exeTime\": 83291\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/CommonController.ts",
    "groupTitle": "App-Common"
  },
  {
    "type": "get",
    "url": "/api/common/content",
    "title": "Get Content",
    "version": "1.0.0",
    "name": "Get_Content",
    "group": "App-Common",
    "filename": "src/controllers/CommonController.ts",
    "groupTitle": "App-Common"
  },
  {
    "type": "get",
    "url": "/api/common/designer-details-of/:type/:id",
    "title": "Get Designer Product/Service by ID",
    "version": "1.0.0",
    "name": "Product/Service_by_ID",
    "group": "App-Common",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>Type of item to fetch. Can be either <code>product</code> or <code>service</code>.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "id",
            "description": "<p>The unique identifier of the product or service.</p>"
          }
        ]
      }
    },
    "success": {
      "examples": [
        {
          "title": "Success-Response (Product Detail):",
          "content": "{\n  \"status\": 200,\n  \"statusText\": \"SUCCESS\",\n  \"message\": \"Designer product details retrieved successfully\",\n  \"data\": {\n    \"_id\": \"123\",\n    \"name\": \"Product Name\",\n    \"description\": \"Product description\",\n    \"price\": 150,\n    \"userType\": \"designer\",\n    \"isActive\": true,\n    \"isApproved\": true,\n    // other product details\n  },\n  \"exeTime\": 83291\n}",
          "type": "json"
        },
        {
          "title": "Success-Response (Service Detail):",
          "content": "{\n  \"status\": 200,\n  \"statusText\": \"SUCCESS\",\n  \"message\": \"Designer service details retrieved successfully\",\n  \"data\": {\n    \"_id\": \"456\",\n    \"name\": \"Service Name\",\n    \"description\": \"Service description\",\n    \"price\": 50,\n    \"userType\": \"designer\",\n    \"isActive\": true,\n    // other service details\n  },\n  \"exeTime\": 83291\n}",
          "type": "json"
        }
      ]
    },
    "error": {
      "fields": {
        "Error 4xx": [
          {
            "group": "Error 4xx",
            "type": "Object",
            "optional": false,
            "field": "400",
            "description": "<p>BadRequest Invalid request, missing or invalid parameters.</p>"
          },
          {
            "group": "Error 4xx",
            "type": "Object",
            "optional": false,
            "field": "404",
            "description": "<p>NotFound Product or Service not found.</p>"
          }
        ]
      }
    },
    "filename": "src/controllers/CommonController.ts",
    "groupTitle": "App-Common"
  },
  {
    "type": "get",
    "url": "/api/common/vendors",
    "title": "vendors List",
    "version": "1.0.0",
    "name": "Vendor_List",
    "group": "App-Common",
    "filename": "src/controllers/CommonController.ts",
    "groupTitle": "App-Common"
  },
  {
    "type": "get",
    "url": "/api/common/user-or-vendors",
    "title": "",
    "version": "1.0.0",
    "name": "user-or-vendors",
    "group": "App-Common",
    "success": {
      "examples": [
        {
          "title": "Success-Response:",
          "content": "{\"status\":200,\"statusText\":\"SUCCESS\",\"message\":\"list\",\"data\":{\"data\":[{\"name\":\"Afghanistan\",\"region\":\"Asia\",\"id\":\"1\",\"latitude\":33,\"longitude\":65,\"emoji\":\"🇦🇫\",\"currency\":\"AFN\",\"currency_symbol\":\"؋\",\"phonecode\":1,\"is_status\":true,\"_id\":\"646b2e0f46865f1f6556529e\",\"iso3\":\"AFG\",\"iso2\":\"AF\",\"numeric_code\":\"004\",\"phone_code\":\"93\",\"capital\":\"Kabul\",\"currency_name\":\"Afghan afghani\",\"tld\":\".af\",\"native\":\"افغانستان\",\"subregion\":\"Southern Asia\",\"timezones\":[{\"zoneName\":\"Asia/Kabul\",\"gmtOffset\":16200,\"gmtOffsetName\":\"UTC+04:30\",\"abbreviation\":\"AFT\",\"tzName\":\"Afghanistan Time\"}],\"translations\":{\"kr\":\"아프가니스탄\",\"pt-BR\":\"Afeganistão\",\"pt\":\"Afeganistão\",\"nl\":\"Afghanistan\",\"hr\":\"Afganistan\",\"fa\":\"افغانستان\",\"de\":\"Afghanistan\",\"es\":\"Afganistán\",\"fr\":\"Afghanistan\",\"ja\":\"アフガニスタン\",\"it\":\"Afghanistan\",\"cn\":\"阿富汗\",\"tr\":\"Afganistan\"},\"emojiU\":\"U+1F1E6 U+1F1EB\"},{\"name\":\"Aland Islands\",\"region\":\"Europe\",\"id\":\"2\",\"latitude\":60.116667,\"longitude\":19.9,\"emoji\":\"🇦🇽\",\"currency\":\"EUR\",\"currency_symbol\":\"€\",\"phonecode\":1,\"is_status\":true,\"_id\":\"646b2e0f46865f1f6556529f\",\"iso3\":\"ALA\",\"iso2\":\"AX\",\"numeric_code\":\"248\",\"phone_code\":\"+358-18\",\"capital\":\"Mariehamn\",\"currency_name\":\"Euro\",\"tld\":\".ax\",\"native\":\"Åland\",\"subregion\":\"Northern Europe\",\"timezones\":[{\"zoneName\":\"Europe/Mariehamn\",\"gmtOffset\":7200,\"gmtOffsetName\":\"UTC+02:00\",\"abbreviation\":\"EET\",\"tzName\":\"Eastern European Time\"}],\"translations\":{\"kr\":\"올란드 제도\",\"pt-BR\":\"Ilhas de Aland\",\"pt\":\"Ilhas de Aland\",\"nl\":\"Ålandeilanden\",\"hr\":\"Ålandski otoci\",\"fa\":\"جزایر الند\",\"de\":\"Åland\",\"es\":\"Alandia\",\"fr\":\"Åland\",\"ja\":\"オーランド諸島\",\"it\":\"Isole Aland\",\"cn\":\"奥兰群岛\",\"tr\":\"Åland Adalari\"},\"emojiU\":\"U+1F1E6 U+1F1FD\"},{\"name\":\"Albania\",\"region\":\"Europe\",\"id\":\"3\",\"latitude\":41,\"longitude\":20,\"emoji\":\"🇦🇱\",\"currency\":\"ALL\",\"currency_symbol\":\"Lek\",\"phonecode\":1,\"is_status\":true,\"_id\":\"646b2e0f46865f1f655652a0\",\"iso3\":\"ALB\",\"iso2\":\"AL\",\"numeric_code\":\"008\",\"phone_code\":\"355\",\"capital\":\"Tirana\",\"currency_name\":\"Albanian lek\",\"tld\":\".al\",\"native\":\"Shqipëria\",\"subregion\":\"Southern Europe\",\"timezones\":[{\"zoneName\":\"Europe/Tirane\",\"gmtOffset\":3600,\"gmtOffsetName\":\"UTC+01:00\",\"abbreviation\":\"CET\",\"tzName\":\"Central European Time\"}],\"translations\":{\"kr\":\"알바니아\",\"pt-BR\":\"Albânia\",\"pt\":\"Albânia\",\"nl\":\"Albanië\",\"hr\":\"Albanija\",\"fa\":\"آلبانی\",\"de\":\"Albanien\",\"es\":\"Albania\",\"fr\":\"Albanie\",\"ja\":\"アルバニア\",\"it\":\"Albania\",\"cn\":\"阿尔巴尼亚\",\"tr\":\"Arnavutluk\"},\"emojiU\":\"U+1F1E6 U+1F1F1\"}]},\"exeTime\":118193}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/CommonController.ts",
    "groupTitle": "App-Common"
  },
  {
    "type": "get",
    "url": "/api/common/users",
    "title": "users List",
    "version": "1.0.0",
    "name": "users_List",
    "group": "App-Common",
    "filename": "src/controllers/CommonController.ts",
    "groupTitle": "App-Common"
  },
  {
    "type": "post",
    "url": "/api/app/cart/add-item",
    "title": "Add Items to Cart",
    "version": "1.0.0",
    "name": "AddToCart",
    "group": "Cart",
    "description": "<p>This API allows users to add multiple products to their cart.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String[]",
            "optional": false,
            "field": "productId",
            "description": "<p>Array of product IDs to add to the cart.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": false,
            "field": "quantity",
            "description": "<p>Quantity for each product (same for all).</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Request Example:",
          "content": "{\n  \"productId\": [\"65a3f0c7d90d6e001e5a88a1\", \"65a3f1d8d90d6e001e5a88b2\"],\n  \"quantity\": 1\n}",
          "type": "json"
        }
      ]
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "status",
            "description": "<p>SUCCESS</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Response data</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data.cart",
            "description": "<p>Updated cart details</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "data.cart._id",
            "description": "<p>Cart ID</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "data.cart.userId",
            "description": "<p>User ID</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "data.cart.vendorId",
            "description": "<p>Vendor ID (ensures products are from the same vendor)</p>"
          },
          {
            "group": "Success 200",
            "type": "Number",
            "optional": false,
            "field": "data.cart.totalAmount",
            "description": "<p>Total cart amount</p>"
          },
          {
            "group": "Success 200",
            "type": "Object[]",
            "optional": false,
            "field": "data.addedItems",
            "description": "<p>List of added cart items</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "data.addedItems._id",
            "description": "<p>Cart item ID</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "data.addedItems.productId",
            "description": "<p>Product ID</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "data.addedItems.cartId",
            "description": "<p>Cart ID</p>"
          },
          {
            "group": "Success 200",
            "type": "Number",
            "optional": false,
            "field": "data.addedItems.quantity",
            "description": "<p>Quantity added</p>"
          },
          {
            "group": "Success 200",
            "type": "Number",
            "optional": false,
            "field": "data.addedItems.price",
            "description": "<p>Total price for the product</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"status\": \"SUCCESS\",\n  \"message\": \"Items added to the cart successfully!\",\n  \"data\": {\n    \"cart\": {\n      \"_id\": \"65a4b0c7d90d6e001e5a88a1\",\n      \"userId\": \"64f8e0c7d90d6e001e5b99c2\",\n      \"vendorId\": \"6543a1b7e9c87f001c4d2aa3\",\n      \"totalAmount\": 250\n    },\n    \"addedItems\": [\n      {\n        \"_id\": \"65a4b0c7d90d6e001e5a88b2\",\n        \"productId\": \"65a3f0c7d90d6e001e5a88a1\",\n        \"cartId\": \"65a4b0c7d90d6e001e5a88a1\",\n        \"quantity\": 1,\n        \"price\": 100\n      },\n      {\n        \"_id\": \"65a4b0c7d90d6e001e5a88b3\",\n        \"productId\": \"65a3f1d8d90d6e001e5a88b2\",\n        \"cartId\": \"65a4b0c7d90d6e001e5a88a1\",\n        \"quantity\": 1,\n        \"price\": 150\n      }\n    ]\n  }\n}",
          "type": "json"
        }
      ]
    },
    "error": {
      "fields": {
        "400 BADREQUEST": [
          {
            "group": "400 BADREQUEST",
            "type": "String",
            "optional": false,
            "field": "status",
            "description": "<p>BADREQUEST</p>"
          },
          {
            "group": "400 BADREQUEST",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Invalid product data</p>"
          }
        ],
        "404 NOTFOUND": [
          {
            "group": "404 NOTFOUND",
            "type": "String",
            "optional": false,
            "field": "status",
            "description": "<p>NOTFOUND</p>"
          },
          {
            "group": "404 NOTFOUND",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Product not found</p>"
          }
        ],
        "409 CONFLICT": [
          {
            "group": "409 CONFLICT",
            "type": "String",
            "optional": false,
            "field": "status",
            "description": "<p>CONFLICT</p>"
          },
          {
            "group": "409 CONFLICT",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Cannot add products from different vendors</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Error Response:",
          "content": "{\n  \"status\": \"BADREQUEST\",\n  \"message\": \"Invalid product data!\"\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/CartController.ts",
    "groupTitle": "Cart"
  },
  {
    "type": "post",
    "url": "/api/app/cart/add-item",
    "title": "Add To Cart",
    "version": "1.0.0",
    "name": "Add_To_Cart",
    "group": "Cart",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "productId",
            "description": "<p>Product Id</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "quantity",
            "description": "<p>Quantity.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-addItem-Request-Example:",
          "content": "{\"productId\":\"\",\"quantity\":0}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/OrderController.ts",
    "groupTitle": "Cart"
  },
  {
    "type": "get",
    "url": "/api/app/cart/get-cart",
    "title": "Cart",
    "version": "1.0.0",
    "name": "Cart",
    "group": "Cart",
    "filename": "src/controllers/User/CartController.ts",
    "groupTitle": "Cart"
  },
  {
    "type": "put",
    "url": "/api/app/cart/change-quantity",
    "title": "Change Quantity",
    "version": "1.0.0",
    "name": "Change_Quantity",
    "group": "Cart",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "itemId",
            "description": "<p>Item Id</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "quantity",
            "description": "<p>Quantity.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-updateQuantity-Request-Example:",
          "content": "{\"itemId\":\"\",\"quantity\":0}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/CartController.ts",
    "groupTitle": "Cart"
  },
  {
    "type": "post",
    "url": "/api/designer/catalogue/add",
    "title": "Add Service",
    "version": "1.0.0",
    "name": "Add",
    "group": "Designer",
    "description": "<p>Adds a new service to the catalogue based on the provided fields.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "name",
            "description": "<p>Name of the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "Array",
            "optional": true,
            "field": "images",
            "description": "<p>Array of image URLs related to the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "description",
            "description": "<p>Description of the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "categoryId",
            "description": "<p>ID of the category the service belongs to.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "serviceFee",
            "description": "<p>Fee for the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "Boolean",
            "optional": true,
            "field": "availability",
            "description": "<p>Availability status of the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "Array",
            "optional": true,
            "field": "attributes",
            "description": "<p>List of attributes (name, ar_name, value).</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "price",
            "description": "<p>Price of the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "bookingConsultationFee",
            "description": "<p>Consultation fee for booking.</p>"
          },
          {
            "group": "Parameter",
            "type": "Boolean",
            "optional": true,
            "field": "bookingConsultationStatus",
            "description": "<p>{ type: String, enum: [&quot;pending&quot;, &quot;confirmed&quot;]},.</p>"
          },
          {
            "group": "Parameter",
            "type": "Array",
            "optional": true,
            "field": "tags",
            "description": "<p>List of tags associated with the service.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Request Example:",
          "content": "{\n  \"name\": \"Hair Styling\",\n  \"images\": [\"https://example.com/hair1.jpg\", \"https://example.com/hair2.jpg\"],\n  \"description\": \"A category for all hair styling services.\",\n  \"categoryId\": \"65b6e8d6e7a5c3f001e2a8c9\",\n  \"serviceFee\": 50,\n  \"availability\": true,\n  \"attributes\": [\n    { \"name\": \"Hair Length\", \"ar_name\": \"طول الشعر\", \"value\": \"Long\" },\n    { \"name\": \"Gender\", \"ar_name\": \"جنس\", \"value\": \"Unisex\" }\n  ],\n  \"price\": 100,\n  \"bookingConsultationFee\": 20,\n  \"bookingConsultationStatus\": true,\n  \"tags\": [\"hair\", \"styling\", \"salon\"],\n  \"isDeleted\": false\n}",
          "type": "json"
        }
      ]
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>New service entry data.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"Service Added Successfully\",\n  \"data\": {\n    \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n    \"name\": \"Hair Styling\",\n    \"images\": [\"https://example.com/hair1.jpg\", \"https://example.com/hair2.jpg\"],\n    \"description\": \"A category for all hair styling services.\",\n    \"categoryId\": \"65b6e8d6e7a5c3f001e2a8c9\",\n    \"serviceFee\": 50,\n    \"availability\": true,\n    \"attributes\": [\n      { \"name\": \"Hair Length\", \"ar_name\": \"طول الشعر\", \"value\": \"Long\" },\n      { \"name\": \"Gender\", \"ar_name\": \"جنس\", \"value\": \"Unisex\" }\n    ],\n    \"price\": 100,\n    \"bookingConsultationFee\": 20,\n    \"bookingConsultationStatus\": true,\n    \"tags\": [\"hair\", \"styling\", \"salon\"],\n    \"isDeleted\": false,\n    \"created_at\": \"2025-03-12T12:34:56.789Z\"\n  }\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/CatalogueController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "post",
    "url": "/api/designer/product/add",
    "title": "Add Product",
    "version": "1.0.0",
    "name": "AddProduct",
    "group": "Designer",
    "description": "<p>Adds a new product to the catalogue based on the provided fields.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "name",
            "description": "<p>Name of the product.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "description",
            "description": "<p>Description of the product.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": false,
            "field": "price",
            "description": "<p>Price of the product.</p>"
          },
          {
            "group": "Parameter",
            "type": "Array",
            "optional": false,
            "field": "images",
            "description": "<p>Array of image URLs for the product.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "availability",
            "description": "<p>Availability status of the product.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "categoryId",
            "description": "<p>Category ID associated with the product.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "userType",
            "description": "<p>Type of user adding the product (&quot;vendor&quot; or &quot;designer&quot;).</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Request Example:",
          "content": "{\n  \"name\": \"Luxury Sofa\",\n  \"description\": \"A high-quality luxury sofa with premium materials.\",\n  \"price\": 1200,\n  \"images\": [\"https://example.com/sofa1.jpg\", \"https://example.com/sofa2.jpg\"],\n  \"availability\": \"In Stock\",\n  \"categoryId\": \"65a2e4c7d90d6e001e5a88b3\",\n  \"userType\": \"designer\"\n}",
          "type": "json"
        }
      ]
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>New product entry data.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"Product Added Successfully\",\n  \"data\": {\n    \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n    \"name\": \"Luxury Sofa\",\n    \"description\": \"A high-quality luxury sofa with premium materials.\",\n    \"price\": 1200,\n    \"images\": [\"https://example.com/sofa1.jpg\", \"https://example.com/sofa2.jpg\"],\n    \"availability\": \"In Stock\",\n    \"categoryId\": \"65a2e4c7d90d6e001e5a88b3\",\n    \"userType\": \"designer\",\n    \"created_at\": \"2025-03-12T12:34:56.789Z\"\n  }\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/ProductController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "put",
    "url": "/api/designer/catalogue/status-change/:id",
    "title": "Change Service Status",
    "version": "1.0.0",
    "name": "ChangeStatus",
    "group": "Designer",
    "description": "<p>Toggles the active status of an existing service entry.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "id",
            "description": "<p>Catalogue ID (in URL params).</p>"
          }
        ]
      }
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Updated service data with changed status.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"Status Change Successfully\",\n  \"data\": {\n    \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n    \"isActive\": true,\n    \"updated_at\": \"2025-03-12T12:34:56.789Z\"\n  }\n}",
          "type": "json"
        }
      ]
    },
    "error": {
      "examples": [
        {
          "title": "Error Response:",
          "content": "{\n  \"success\": false,\n  \"message\": \"Service not found\"\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/CatalogueController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "put",
    "url": "/api/designer/product/delete/:id",
    "title": "Delete Product",
    "version": "1.0.0",
    "name": "DeleteProduct",
    "group": "Designer",
    "description": "<p>Marks a product as deleted and deactivates it.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "id",
            "description": "<p>Product ID (in URL params).</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Request Example:",
          "content": "DELETE /api/designer/product/delete/65b6e8d6e7a5c3f001e2a8c9",
          "type": "json"
        }
      ]
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Empty object (since product is deleted).</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"Product deleted successfully\",\n  \"data\": {}\n}",
          "type": "json"
        }
      ]
    },
    "error": {
      "examples": [
        {
          "title": "Error Response (Product Not Found):",
          "content": "{\n  \"success\": false,\n  \"message\": \"Product not found!\"\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/ProductController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "put",
    "url": "/api/designer/catalogue/delete/:id",
    "title": "Delete Service",
    "version": "1.0.0",
    "name": "DeleteService",
    "group": "Designer",
    "description": "<p>Marks a service as deleted and deactivates it.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "id",
            "description": "<p>Catalogue ID (in URL params).</p>"
          }
        ]
      }
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"Service deleted successfully\",\n  \"data\": {}\n}",
          "type": "json"
        }
      ]
    },
    "error": {
      "examples": [
        {
          "title": "Error Response:",
          "content": "{\n  \"success\": false,\n  \"message\": \"Service not found!\"\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/CatalogueController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "put",
    "url": "/api/designer/catalogue/edit/:id",
    "title": "Edit Service",
    "version": "1.0.0",
    "name": "Edit",
    "group": "Designer",
    "description": "<p>Updates an existing Service entry based on the provided fields. Only services can be edited.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "id",
            "description": "<p>Catalogue ID (in URL params).</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "name",
            "description": "<p>Name of the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "ar_name",
            "description": "<p>Arabic name of the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "image",
            "description": "<p>Image URL of the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "Array",
            "optional": true,
            "field": "gallery",
            "description": "<p>Array of image URLs for gallery.</p>"
          },
          {
            "group": "Parameter",
            "type": "Boolean",
            "optional": true,
            "field": "isFeatured",
            "description": "<p>Whether the service is featured.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "description",
            "description": "<p>Description of the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "ar_description",
            "description": "<p>Arabic description of the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "addOns",
            "description": "<p>Additional items or features.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "priceAddOn",
            "description": "<p>Additional price for add-ons.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "price",
            "description": "<p>Price of the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "capacity",
            "description": "<p>Capacity of the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "categoryId",
            "description": "<p>Category ID associated with the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "Array",
            "optional": true,
            "field": "attributes",
            "description": "<p>List of attributes (name, ar_name, value).</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "appointmentFee",
            "description": "<p>Appointment fee.</p>"
          },
          {
            "group": "Parameter",
            "type": "Array",
            "optional": true,
            "field": "tags",
            "description": "<p>Array of tags for categorization.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Request Example:",
          "content": "{\n  \"name\": \"Luxury Spa Treatment\",\n  \"image\": \"https://example.com/image.jpg\",\n  \"isFeatured\": true,\n  \"description\": \"A high-quality luxury spa treatment.\",\n  \"categoryId\": \"65a2e4c7d90d6e001e5a88b3\",\n  \"attributes\": [{ \"name\": \"Duration\", \"value\": \"60 min\" }],\n  \"price\": 150,\n  \"appointmentFee\": 20,\n  \"tags\": [\"Spa\", \"Luxury\"],\n}",
          "type": "json"
        }
      ]
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Updated service data.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"Service Updated Successfully\",\n  \"data\": {\n    \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n    \"name\": \"Luxury Spa Treatment\",\n    \"image\": \"https://example.com/image.jpg\",\n    \"isFeatured\": true,\n    \"description\": \"A high-quality luxury spa treatment.\",\n    \"categoryId\": \"65a2e4c7d90d6e001e5a88b3\",\n    \"attributes\": [{ \"name\": \"Duration\", \"value\": \"60 min\" }],\n    \"price\": 150,\n    \"appointmentFee\": 20,\n    \"tags\": [\"Spa\", \"Luxury\"],\n    \"updated_at\": \"2025-03-12T12:34:56.789Z\"\n  }\n}",
          "type": "json"
        }
      ]
    },
    "error": {
      "examples": [
        {
          "title": "Error Response:",
          "content": "{\n  \"success\": false,\n  \"message\": \"Only services can be edited\"\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/CatalogueController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "put",
    "url": "/api/designer/product/edit/:id",
    "title": "Edit Product",
    "version": "1.0.0",
    "name": "EditProduct",
    "group": "Designer",
    "description": "<p>Updates an existing product entry based on the provided fields. Only designer products can be edited.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "id",
            "description": "<p>Product ID (in URL params).</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "name",
            "description": "<p>Name of the product.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "image",
            "description": "<p>Image URL of the product.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "description",
            "description": "<p>Description of the product.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "price",
            "description": "<p>Price of the product.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "categoryId",
            "description": "<p>Category ID associated with the product.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "availability",
            "description": "<p>Availability status of the product.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Request Example:",
          "content": "{\n  \"name\": \"Luxury Handbag\",\n  \"image\": \"https://example.com/image.jpg\",\n  \"description\": \"A high-end luxury handbag.\",\n  \"categoryId\": \"65a2e4c7d90d6e001e5a88b3\",\n  \"price\": 200,\n  \"availability\": \"In Stock\"\n}",
          "type": "json"
        }
      ]
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Updated product data.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"Product Updated Successfully\",\n  \"data\": {\n    \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n    \"name\": \"Luxury Handbag\",\n    \"image\": \"https://example.com/image.jpg\",\n    \"description\": \"A high-end luxury handbag.\",\n    \"categoryId\": \"65a2e4c7d90d6e001e5a88b3\",\n    \"price\": 200,\n    \"availability\": \"In Stock\",\n    \"updated_at\": \"2025-03-12T12:34:56.789Z\"\n  }\n}",
          "type": "json"
        }
      ]
    },
    "error": {
      "examples": [
        {
          "title": "Error Response:",
          "content": "{\n  \"success\": false,\n  \"message\": \"Invalid or missing Product ID\"\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/ProductController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "get",
    "url": "/api/designer/catalogue/view/:id",
    "title": "Get Service Details",
    "version": "1.0.0",
    "name": "GetCatalogueDetails",
    "group": "Designer",
    "description": "<p>Retrieves the details of a specific catalogue item based on the provided ID.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "id",
            "description": "<p>Catalogue item ID.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Request Example:",
          "content": "{\n  \"id\": \"65b6e8d6e7a5c3f001e2a8d0\"\n}",
          "type": "json"
        }
      ]
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Catalogue item details including category and statistics.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"SUCCESS\",\n  \"data\": {\n    \"_id\": \"65b6e8d6e7a5c3f001e2a8d0\",\n    \"name\": \"Hair Styling Package\",\n    \"categoryId\": {\n      \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n      \"name\": \"Hair Styling\"\n    },\n    \"price\": 150,\n    \"ratingCount\": 12,\n    \"availability\": \"in_stock\",\n    \"isActive\": true,\n    \"isApproved\": true,\n    \"created_at\": \"2025-03-10T12:34:56.789Z\",\n    \"totalLikes\": 0,\n    \"totalBookings\": 0,\n    \"totalViews\": 0,\n    \"totalClicks\": 0\n  }\n}",
          "type": "json"
        }
      ]
    },
    "error": {
      "examples": [
        {
          "title": "Error Response:",
          "content": "{\n  \"success\": false,\n  \"message\": \"NOT FOUND\",\n  \"error\": \"Catalogue not found\"\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/CatalogueController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "get",
    "url": "/api/designer/catalogue/list",
    "title": "Get Service List",
    "version": "1.0.0",
    "name": "GetCatalogueList",
    "group": "Designer",
    "description": "<p>Retrieves a paginated list of catalogue items for the authenticated vendor, based on various filters.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "page",
            "defaultValue": "1",
            "description": "<p>Page number for pagination.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "limit",
            "defaultValue": "10",
            "description": "<p>Number of items per page.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "search",
            "description": "<p>Search query for filtering by name or Arabic name.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "start_date",
            "description": "<p>Start date for filtering by creation date (YYYY-MM-DD).</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "end_date",
            "description": "<p>End date for filtering by creation date (YYYY-MM-DD).</p>"
          },
          {
            "group": "Parameter",
            "type": "Boolean",
            "optional": true,
            "field": "status",
            "description": "<p>Filter by active status (true/false).</p>"
          },
          {
            "group": "Parameter",
            "type": "Boolean",
            "optional": true,
            "field": "isApproved",
            "description": "<p>Filter by approval status (true/false).</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "categoryId",
            "description": "<p>Filter by category ID.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "availability",
            "description": "<p>Filter by availability status.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "min_price",
            "description": "<p>Minimum price range filter.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "max_price",
            "description": "<p>Maximum price range filter.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "min_likes",
            "description": "<p>Minimum likes/rating count filter.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Request Example:",
          "content": "{\n  \"page\": 1,\n  \"limit\": 10,\n  \"search\": \"Hair Styling\",\n  \"start_date\": \"2025-03-01\",\n  \"end_date\": \"2025-03-12\",\n  \"status\": true,\n  \"isApproved\": true,\n  \"categoryId\": \"65b6e8d6e7a5c3f001e2a8c9\",\n  \"availability\": \"in_stock\",\n  \"min_price\": 50,\n  \"max_price\": 200,\n  \"min_likes\": 10\n}",
          "type": "json"
        }
      ]
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Paginated list of catalogue items.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"SUCCESS\",\n  \"data\": {\n    \"docs\": [\n      {\n        \"_id\": \"65b6e8d6e7a5c3f001e2a8d0\",\n        \"name\": \"Hair Styling Package\",\n        \"categoryId\": {\n          \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n          \"name\": \"Hair Styling\"\n        },\n        \"price\": 150,\n        \"ratingCount\": 12,\n        \"availability\": \"in_stock\",\n        \"isActive\": true,\n        \"isApproved\": true,\n        \"created_at\": \"2025-03-10T12:34:56.789Z\"\n      }\n    ],\n    \"totalDocs\": 1,\n    \"limit\": 10,\n    \"page\": 1,\n    \"totalPages\": 1\n  }\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/CatalogueController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "get",
    "url": "/api/designer/product-category/list",
    "title": "Get Product Category List",
    "version": "1.0.0",
    "name": "GetProductCategoryList",
    "group": "Designer",
    "description": "<p>Retrieves a paginated list of product categories with filtering options.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "page",
            "defaultValue": "1",
            "description": "<p>Page number for pagination.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "limit",
            "defaultValue": "10",
            "description": "<p>Number of items per page.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "search",
            "description": "<p>Search term to filter categories by name.</p>"
          },
          {
            "group": "Parameter",
            "type": "Boolean",
            "optional": true,
            "field": "status",
            "description": "<p>Filter by active status (true/false).</p>"
          }
        ]
      }
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Paginated product category list.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"Product Category List Fetched Successfully!\",\n  \"data\": {\n    \"docs\": [\n      {\n        \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n        \"name\": \"Furniture\",\n        \"description\": \"Luxury furniture collection\",\n        \"isActive\": true,\n        \"createdAt\": \"2025-03-12T12:34:56.789Z\"\n      }\n    ],\n    \"totalDocs\": 1,\n    \"limit\": 10,\n    \"page\": 1,\n    \"totalPages\": 1\n  }\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/ProductCategoryController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "get",
    "url": "/api/designer/product/view/:id",
    "title": "View Product Details",
    "version": "1.0.0",
    "name": "GetProductDetails",
    "group": "Designer",
    "description": "<p>Fetches the details of a specific product based on the provided ID.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "id",
            "description": "<p>Product ID.</p>"
          }
        ]
      }
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Product details including category, likes, sales, views, and clicks.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"List\",\n  \"data\": {\n    \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n    \"name\": \"Premium Haircut\",\n    \"description\": \"A professional haircut service with styling included.\",\n    \"categoryId\": {\n      \"_id\": \"65a2e4c7d90d6e001e5a88b3\",\n      \"name\": \"Haircare\"\n    },\n    \"likesCount\": 0,\n    \"salesCount\": 0,\n    \"views\": 0,\n    \"clicks\": 0\n  }\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/ProductController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "get",
    "url": "/api/designer/product/list",
    "title": "Get Product List",
    "version": "1.0.0",
    "name": "GetProductList",
    "group": "Designer",
    "description": "<p>Retrieves a paginated list of products with filtering options.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "page",
            "defaultValue": "1",
            "description": "<p>Page number for pagination.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "limit",
            "defaultValue": "10",
            "description": "<p>Number of items per page.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "search",
            "description": "<p>Search term to filter products by name.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "start_date",
            "description": "<p>Start date for filtering by creation date.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "end_date",
            "description": "<p>End date for filtering by creation date.</p>"
          },
          {
            "group": "Parameter",
            "type": "Boolean",
            "optional": true,
            "field": "status",
            "description": "<p>Filter by active status (true/false).</p>"
          },
          {
            "group": "Parameter",
            "type": "Boolean",
            "optional": true,
            "field": "isApproved",
            "description": "<p>Filter by approval status (true/false).</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "min_price",
            "description": "<p>Minimum price filter.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "max_price",
            "description": "<p>Maximum price filter.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "categoryId",
            "description": "<p>Filter by category ID.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "availability",
            "description": "<p>Filter by availability status.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "min_likes",
            "description": "<p>Minimum likes filter.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "max_likes",
            "description": "<p>Maximum likes filter.</p>"
          }
        ]
      }
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Paginated product list.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"List\",\n  \"data\": {\n    \"docs\": [\n      {\n        \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n        \"name\": \"Luxury Sofa\",\n        \"description\": \"A high-quality luxury sofa with premium materials.\",\n        \"price\": 1200,\n        \"images\": [\"https://example.com/sofa1.jpg\", \"https://example.com/sofa2.jpg\"],\n        \"availability\": \"In Stock\",\n        \"categoryId\": \"65a2e4c7d90d6e001e5a88b3\",\n        \"userType\": \"designer\",\n        \"created_at\": \"2025-03-12T12:34:56.789Z\"\n      }\n    ],\n    \"totalDocs\": 1,\n    \"limit\": 10,\n    \"page\": 1,\n    \"totalPages\": 1\n  }\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/ProductController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "get",
    "url": "/api/designer/category/list",
    "title": "Get Service Category List",
    "version": "1.0.0",
    "name": "GetServiceCategoryList",
    "group": "Designer",
    "description": "<p>Retrieves a paginated list of service and product categories available for designers.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "page",
            "defaultValue": "1",
            "description": "<p>Page number for pagination.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "limit",
            "defaultValue": "10",
            "description": "<p>Number of items per page.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "search",
            "description": "<p>Search query for filtering by category name or Arabic name.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "start_date",
            "description": "<p>Start date for filtering by creation date (YYYY-MM-DD).</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "end_date",
            "description": "<p>End date for filtering by creation date (YYYY-MM-DD).</p>"
          },
          {
            "group": "Parameter",
            "type": "Boolean",
            "optional": true,
            "field": "status",
            "description": "<p>Filter by active status (true/false).</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Request Example:",
          "content": "{\n  \"page\": 1,\n  \"limit\": 10,\n  \"search\": \"Makeup\",\n  \"start_date\": \"2025-03-01\",\n  \"end_date\": \"2025-03-12\",\n  \"status\": true\n}",
          "type": "json"
        }
      ]
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Paginated list of categories.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"SUCCESS\",\n  \"data\": {\n    \"docs\": [\n      {\n        \"_id\": \"65b6e8d6e7a5c3f001e2a8f1\",\n        \"name\": \"Makeup Services\",\n        \"ar_name\": \"خدمات المكياج\",\n        \"isActive\": true,\n        \"created_at\": \"2025-03-10T12:34:56.789Z\"\n      }\n    ],\n    \"totalDocs\": 1,\n    \"limit\": 10,\n    \"page\": 1,\n    \"totalPages\": 1\n  }\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/CategoryController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "put",
    "url": "/api/designer/product/status-change/:id",
    "title": "Change Product Status",
    "version": "1.0.0",
    "name": "StatusChange",
    "group": "Designer",
    "description": "<p>Toggles the active status of a product.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "id",
            "description": "<p>Product ID (in URL params).</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Request Example:",
          "content": "PUT /api/designer/product/status/65b6e8d6e7a5c3f001e2a8c9",
          "type": "json"
        }
      ]
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Updated product details.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"Status Change Successfully\",\n  \"data\": {\n    \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n    \"name\": \"Luxury Spa Treatment\",\n    \"isActive\": false,\n    \"categoryId\": \"65a2e4c7d90d6e001e5a88b3\",\n    \"updated_at\": \"2025-03-12T12:34:56.789Z\"\n  }\n}",
          "type": "json"
        }
      ]
    },
    "error": {
      "examples": [
        {
          "title": "Error Response (Product Not Found):",
          "content": "{\n  \"success\": false,\n  \"message\": \"Product not found\"\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/ProductController.ts",
    "groupTitle": "Designer"
  },
  {
    "type": "post",
    "url": "/api/designer/auth/change-password",
    "title": "Change Password",
    "version": "1.0.0",
    "name": "Change_Password",
    "group": "Designer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "oldPassword",
            "description": "<p>Old Password.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "newPassword",
            "description": "<p>New Password.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-changePassword-Request-Example:",
          "content": "{\"oldPassword\":\"Test@123\",\"newPassword\":\"Test@12345\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/AuthController.ts",
    "groupTitle": "Designer_Auth"
  },
  {
    "type": "post",
    "url": "/api/designer/auth/delete-account",
    "title": "Delete Account",
    "version": "1.0.0",
    "name": "Delete_Account",
    "group": "Designer_Auth",
    "filename": "src/controllers/Designer/AuthController.ts",
    "groupTitle": "Designer_Auth"
  },
  {
    "type": "get",
    "url": "/api/designer/auth/get-profile",
    "title": "Get Profile",
    "version": "1.0.0",
    "name": "Get_Profile",
    "group": "Designer_Auth",
    "filename": "src/controllers/Designer/AuthController.ts",
    "groupTitle": "Designer_Auth"
  },
  {
    "type": "post",
    "url": "/api/designer/auth/login",
    "title": "Login",
    "version": "1.0.0",
    "name": "Login",
    "group": "Designer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "password",
            "description": "<p>Password .</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type (&quot;gamer, designer, vendor&quot;).</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "deviceToken",
            "description": "<p>Device Token.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-login-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"password\":\"Test@123\",\"type\":\"designer\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/AuthController.ts",
    "groupTitle": "Designer_Auth"
  },
  {
    "type": "post",
    "url": "/api/designer/auth/preferrence",
    "title": "Notification Preferrences",
    "version": "1.0.0",
    "name": "Notification_Preferrences",
    "group": "Designer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "Object",
            "optional": false,
            "field": "preferrence.",
            "description": ""
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-preferrence-Request-Example:",
          "content": "{\"preferrence\":{\"order\": true, \"event\": true, \"recommend\": true}}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/AuthController.ts",
    "groupTitle": "Designer_Auth"
  },
  {
    "type": "post",
    "url": "/api/designer/auth/register",
    "title": "Register",
    "version": "1.0.0",
    "name": "Register",
    "group": "Designer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": false,
            "field": "otp",
            "description": "<p>OTP.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "password",
            "description": "<p>Password.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "deviceToken",
            "description": "<p>Device Token.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-register-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"type\":\"designer\",\"otp\":1234,password:\"Test@123\",\"deviceToken\":\"\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/AuthController.ts",
    "groupTitle": "Designer_Auth"
  },
  {
    "type": "post",
    "url": "/api/designer/auth/reset-password",
    "title": "Reset Password",
    "version": "1.0.0",
    "name": "Reset_Password",
    "group": "Designer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "password",
            "description": "<p>Password.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-resetPassword-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"password\":\"Test@123\",\"type\":\"designer\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/AuthController.ts",
    "groupTitle": "Designer_Auth"
  },
  {
    "type": "post",
    "url": "/api/designer/auth/send-otp",
    "title": "Send Otp",
    "version": "1.0.0",
    "name": "Send_Otp",
    "group": "Designer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-sendOtp-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"type\":\"designer\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/AuthController.ts",
    "groupTitle": "Designer_Auth"
  },
  {
    "type": "post",
    "url": "/api/designer/auth/send-signup-otp",
    "title": "Send Signup Otp",
    "version": "1.0.0",
    "name": "Send_Signup_Otp",
    "group": "Designer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-registerOtp-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/AuthController.ts",
    "groupTitle": "Designer_Auth"
  },
  {
    "type": "post",
    "url": "/api/designer/auth/social-signup",
    "title": "Social Signup",
    "version": "1.0.0",
    "name": "Social_Signup",
    "group": "Designer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "email",
            "description": "<p>Email.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "image",
            "description": "<p>Image.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "name",
            "description": "<p>Name.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "socailId",
            "description": "<p>Socail id.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "loginType",
            "description": "<p>Login type.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "deviceType",
            "description": "<p>Device Type.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "deviceToken",
            "description": "<p>Device Token.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-socail-signup-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"type\":\"designer\",email:\"john@yopmail.com\",\"bio\":\"bio\",\"image\":\"\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/AuthController.ts",
    "groupTitle": "Designer_Auth"
  },
  {
    "type": "post",
    "url": "/api/designer/auth/update-profile",
    "title": "Update Profile",
    "version": "1.0.0",
    "name": "Update_Profile",
    "group": "Designer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "email",
            "description": "<p>Email.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "bio",
            "description": "<p>Bio.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "image",
            "description": "<p>Image.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "name",
            "description": "<p>Name.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "document",
            "description": "<p>Document.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "language",
            "description": "<p>Language (&quot;ar&quot;, &quot;en&quot;).</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-updateProfile-Request-Example:",
          "content": "{\"name\":\"UserName\",\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"type\":\"designer\",email:\"john@yopmail.com\",\"bio\":\"bio\",\"image\":\"\", \"document\":\"image/file url\", \"language\": \"en/ar\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/AuthController.ts",
    "groupTitle": "Designer_Auth"
  },
  {
    "type": "post",
    "url": "/api/designer/auth/verify-otp",
    "title": "Verify Otp",
    "version": "1.0.0",
    "name": "Verify_Otp",
    "group": "Designer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "otp",
            "description": "<p>Otp.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-verifyOtp-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"type\":\"designer\", \"otp\":1234}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/Designer/AuthController.ts",
    "groupTitle": "Designer_Auth"
  },
  {
    "type": "post",
    "url": "/api/app/fav/add-remove",
    "title": "Favorite/UnFavorite",
    "version": "1.0.0",
    "name": "Favorite/UnFavorite",
    "group": "Favorite",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>Data Type (&quot;service&quot;, &quot;desginer&quot;, &quot;vendor&quot;, &quot;product&quot;).</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "productId",
            "description": "<p>Product id.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "serviceId",
            "description": "<p>Service id.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "vendorId",
            "description": "<p>Vendor id.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-fav-Request-Example:",
          "content": "{\"productId\":\"\",\"serviceId\":\"\",\"type\":\"product\",\"vendorId\":\"\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/FavouriteController.ts",
    "groupTitle": "Favorite"
  },
  {
    "type": "get",
    "url": "/api/app/fav/list/:type",
    "title": "Favorite List",
    "version": "1.0.0",
    "name": "Favorite_List",
    "group": "Favorite",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>Data Type (&quot;service&quot;, &quot;desginer&quot;, &quot;vendor&quot;, &quot;product&quot;).</p>"
          }
        ]
      }
    },
    "filename": "src/controllers/User/FavouriteController.ts",
    "groupTitle": "Favorite"
  },
  {
    "type": "post",
    "url": "/api/app/auth/change-password",
    "title": "Change Password",
    "version": "1.0.0",
    "name": "Change_Password",
    "group": "Gamer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "oldPassword",
            "description": "<p>Old Password.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "newPassword",
            "description": "<p>New Password.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-changePassword-Request-Example:",
          "content": "{\"oldPassword\":\"Test@123\",\"newPassword\":\"Test@12345\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "post",
    "url": "/api/app/auth/delete-account",
    "title": "Delete Account",
    "version": "1.0.0",
    "name": "Delete_Account",
    "group": "Gamer_Auth",
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "get",
    "url": "/api/app/auth/get-profile",
    "title": "Get Profile",
    "version": "1.0.0",
    "name": "Get_Profile",
    "group": "Gamer_Auth",
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "post",
    "url": "/api/app/auth/guest-login",
    "title": "Guest Login",
    "version": "1.0.0",
    "name": "Guest_Login",
    "group": "Gamer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "deviceToken",
            "description": "<p>Device Token.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "deviceType",
            "description": "<p>Device Type.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "language",
            "description": "<p>Language.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-guestLogin-Request-Example:",
          "content": "{\"deviceToken\":\"\", \"deviceType\": \"iOS\", , \"language\": \"en\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "post",
    "url": "/api/app/auth/login",
    "title": "Login",
    "version": "1.0.0",
    "name": "Login",
    "group": "Gamer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "password",
            "description": "<p>Password .</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type (&quot;gamer, designer, vendor&quot;).</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "deviceToken",
            "description": "<p>Device Token.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-login-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"password\":\"Test@123\",\"type\":\"gamer\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "post",
    "url": "/api/app/auth/preferrence",
    "title": "Notification Preferrences",
    "version": "1.0.0",
    "name": "Notification_Preferrences",
    "group": "Gamer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "Object",
            "optional": false,
            "field": "preferrence.",
            "description": ""
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-preferrence-Request-Example:",
          "content": "{\"preferrence\":{\"order\": true, \"event\": true, \"recommend\": true}}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "post",
    "url": "/api/app/auth/register",
    "title": "Register",
    "version": "1.0.0",
    "name": "Register",
    "group": "Gamer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type.</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": false,
            "field": "otp",
            "description": "<p>OTP.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "password",
            "description": "<p>Password.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "deviceToken",
            "description": "<p>Device Token.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-register-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"type\":\"gamer\",\"otp\":1234,password:\"Test@123\",\"deviceToken\":\"\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "post",
    "url": "/api/app/auth/reset-password",
    "title": "Reset Password",
    "version": "1.0.0",
    "name": "Reset_Password",
    "group": "Gamer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "password",
            "description": "<p>Password.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-resetPassword-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"password\":\"Test@123\",\"type\":\"gamer\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "post",
    "url": "/api/app/auth/send-otp",
    "title": "Send Otp",
    "version": "1.0.0",
    "name": "Send_Otp",
    "group": "Gamer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-sendOtp-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"type\":\"gamer\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "post",
    "url": "/api/app/auth/send-signup-otp",
    "title": "Send Signup Otp",
    "version": "1.0.0",
    "name": "Send_Signup_Otp",
    "group": "Gamer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-registerOtp-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "post",
    "url": "/api/app/auth/social-signup",
    "title": "Social Signup",
    "version": "1.0.0",
    "name": "Social_Signup",
    "group": "Gamer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "email",
            "description": "<p>Email.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "image",
            "description": "<p>Image.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "name",
            "description": "<p>Name.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "socailId",
            "description": "<p>Socail id.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "loginType",
            "description": "<p>Login type.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "deviceType",
            "description": "<p>Device Type.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "deviceToken",
            "description": "<p>Device Token.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-socail-signup-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"type\":\"gamer\",email:\"john@yopmail.com\",\"bio\":\"bio\",\"image\":\"\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "post",
    "url": "/api/app/auth/update-profile",
    "title": "Update Profile",
    "version": "1.0.0",
    "name": "Update_Profile",
    "group": "Gamer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "email",
            "description": "<p>Email.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "bio",
            "description": "<p>Bio.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "image",
            "description": "<p>Image.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "name",
            "description": "<p>Name.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "document",
            "description": "<p>Document.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "language",
            "description": "<p>Language (&quot;ar&quot;, &quot;en&quot;).</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-updateProfile-Request-Example:",
          "content": "{\"name\":\"UserName\",\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"type\":\"gamer\",email:\"john@yopmail.com\",\"bio\":\"bio\",\"image\":\"\", \"document\":\"image/file url\", \"language\": \"en/ar\"}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "post",
    "url": "/api/app/auth/verify-otp",
    "title": "Verify Otp",
    "version": "1.0.0",
    "name": "Verify_Otp",
    "group": "Gamer_Auth",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "countryCode",
            "description": "<p>Country Code.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "mobileNumber",
            "description": "<p>Mobile Number.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "otp",
            "description": "<p>Otp.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>User Type.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-verifyOtp-Request-Example:",
          "content": "{\"countryCode\":\"91\",\"mobileNumber\":\"9874578547\",\"type\":\"gamer\", \"otp\":1234}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/AuthController.ts",
    "groupTitle": "Gamer_Auth"
  },
  {
    "type": "get",
    "url": "/api/app/home/designer-details/:type/:id",
    "title": "Get Product/Service Details",
    "version": "1.0.0",
    "name": "GetDetailsForDesigner",
    "group": "Home",
    "description": "<p>This API is used to fetch the details of a product or service based on the <code>type</code> ('product' or 'service') and <code>id</code>. It returns the details along with related items from the same category.</p>",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>Type of the item. Valid values are 'product' or 'service'.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "id",
            "description": "<p>The unique identifier (ID) of the product or service.</p>"
          }
        ]
      }
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>The product/service details along with related products/services from the same category.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data.productDetail",
            "description": "<p>(for type='product') The details of the product.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data.service",
            "description": "<p>(for type='service') The details of the service.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object[]",
            "optional": false,
            "field": "data.relatedProducts",
            "description": "<p>(for type='product') List of related products based on the same category.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object[]",
            "optional": false,
            "field": "data.relatedServices",
            "description": "<p>(for type='service') List of related services based on the same category.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success-Response (Product):",
          "content": "HTTP/1.1 200 OK\n{\n  \"status\": \"SUCCESS\",\n  \"message\": \"Product details fetched successfully!\",\n  \"data\": {\n    \"productDetail\": {\n      \"_id\": \"12345\",\n      \"name\": \"Sample Product\",\n      \"categoryId\": {\n        \"_id\": \"67890\",\n        \"name\": \"Sample Category\"\n      },\n      \"designerId\": {\n        \"name\": \"Sample Designer\"\n      },\n      \"price\": 100,\n      \"description\": \"A sample product description.\",\n      \"isFav\": true\n    },\n    \"relatedProducts\": [\n      {\n        \"_id\": \"67891\",\n        \"name\": \"Related Product 1\",\n        \"price\": 120,\n        \"description\": \"A related product.\"\n      },\n      {\n        \"_id\": \"67892\",\n        \"name\": \"Related Product 2\",\n        \"price\": 130,\n        \"description\": \"Another related product.\"\n      }\n    ]\n  }\n}",
          "type": "json"
        },
        {
          "title": "Success-Response (Service):",
          "content": "HTTP/1.1 200 OK\n{\n  \"status\": \"SUCCESS\",\n  \"message\": \"Service details fetched successfully!\",\n  \"data\": {\n    \"service\": {\n      \"_id\": \"67890\",\n      \"name\": \"Web Design Service\",\n      \"categoryId\": {\n        \"_id\": \"12345\",\n        \"name\": \"Design Services\"\n      },\n      \"price\": 500,\n      \"description\": \"A professional web design service.\"\n    },\n    \"relatedServices\": [\n      {\n        \"_id\": \"67891\",\n        \"name\": \"Graphic Design Service\",\n        \"price\": 300,\n        \"description\": \"A creative graphic design service.\"\n      },\n      {\n        \"_id\": \"67892\",\n        \"name\": \"UI/UX Design Service\",\n        \"price\": 400,\n        \"description\": \"A user interface and user experience design service.\"\n      }\n    ]\n  }\n}",
          "type": "json"
        }
      ]
    },
    "error": {
      "fields": {
        "400": [
          {
            "group": "400",
            "optional": false,
            "field": "BadRequest",
            "description": "<p>Invalid type specified Invalid <code>type</code> provided. It should be either 'product' or 'service'.</p>"
          }
        ],
        "403": [
          {
            "group": "403",
            "optional": false,
            "field": "Forbidden",
            "description": "<p>Access denied for non-designers The request is forbidden for users who are not designers.</p>"
          }
        ],
        "404": [
          {
            "group": "404",
            "optional": false,
            "field": "NotFound",
            "description": "<p>Product/Service not found The requested product or service does not exist.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Error-Response (Product Not Found):",
          "content": "HTTP/1.1 404 Not Found\n{\n  \"status\": \"NOTFOUND\",\n  \"message\": \"Product not found!\",\n  \"data\": null\n}",
          "type": "json"
        },
        {
          "title": "Error-Response (Invalid Type):",
          "content": "HTTP/1.1 400 Bad Request\n{\n  \"status\": \"BADREQUEST\",\n  \"message\": \"Invalid type specified. Use 'product' or 'service'.\",\n  \"data\": null\n}",
          "type": "json"
        },
        {
          "title": "Error-Response (Forbidden):",
          "content": "HTTP/1.1 403 Forbidden\n{\n  \"status\": \"FORBIDDEN\",\n  \"message\": \"Access denied for non-designers!\",\n  \"data\": null\n}",
          "type": "json"
        }
      ]
    },
    "examples": [
      {
        "title": "Example usage for Product:",
        "content": "curl -X GET \"/api/app/home/details/product/12345\" -H \"Authorization: Bearer <your-auth-token>\"",
        "type": "curl"
      },
      {
        "title": "Example usage for Service:",
        "content": "curl -X GET \"/api/app/home/details/service/67890\" -H \"Authorization: Bearer <your-auth-token>\"",
        "type": "curl"
      }
    ],
    "filename": "src/controllers/User/HomeController.ts",
    "groupTitle": "Home"
  },
  {
    "type": "get",
    "url": "/api/app/home",
    "title": "Home",
    "version": "1.0.0",
    "name": "Home",
    "group": "Home",
    "filename": "src/controllers/User/HomeController.ts",
    "groupTitle": "Home"
  },
  {
    "type": "get",
    "url": "/api/app/home/product-categories",
    "title": "Product Categories",
    "version": "1.0.0",
    "name": "Product_Categories",
    "group": "Home",
    "filename": "src/controllers/User/HomeController.ts",
    "groupTitle": "Home"
  },
  {
    "type": "get",
    "url": "/api/app/home/product-detail/:id",
    "title": "Product Detail",
    "version": "1.0.0",
    "name": "Product_Detail",
    "group": "Home",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "productId",
            "description": "<p>Product Id.</p>"
          }
        ]
      }
    },
    "filename": "src/controllers/User/HomeController.ts",
    "groupTitle": "Home"
  },
  {
    "type": "get",
    "url": "/api/app/home/products",
    "title": "Products",
    "version": "1.0.0",
    "name": "Products",
    "group": "Home",
    "filename": "src/controllers/User/HomeController.ts",
    "groupTitle": "Home"
  },
  {
    "type": "get",
    "url": "/api/app/home/service-categories",
    "title": "Service Categories",
    "version": "1.0.0",
    "name": "Service_Categories",
    "group": "Home",
    "filename": "src/controllers/User/HomeController.ts",
    "groupTitle": "Home"
  },
  {
    "type": "post",
    "url": "/api/common/file-upload",
    "title": "File Upload",
    "version": "1.0.0",
    "name": "File_Upload",
    "group": "Masters",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "File",
            "optional": false,
            "field": "file",
            "description": "<p>Document file.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>Type (Ex.Document, Type can be which file you are uploading).</p>"
          }
        ]
      }
    },
    "filename": "src/controllers/CommonController.ts",
    "groupTitle": "Masters"
  },
  {
    "type": "post",
    "url": "/api/common/image-upload",
    "title": "Image Upload",
    "version": "1.0.0",
    "name": "Image_Upload",
    "group": "Masters",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "File",
            "optional": false,
            "field": "image",
            "description": "<p>Image.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "type",
            "description": "<p>Type (Ex.Profile, Type can be which image you are uploading).</p>"
          }
        ]
      }
    },
    "filename": "src/controllers/CommonController.ts",
    "groupTitle": "Masters"
  },
  {
    "type": "get",
    "url": "/api/app/notification/delete/:id?",
    "title": "Gamer Delete Notification",
    "version": "1.0.0",
    "name": "Gamer_Delete_Notification",
    "group": "Notification",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "notificationId",
            "description": "<p>Notification Id (Id is Optional! if given then delete only that notification if not then delete all notifcation).</p>"
          }
        ]
      }
    },
    "filename": "src/controllers/User/NotificationController.ts",
    "groupTitle": "Notification"
  },
  {
    "type": "get",
    "url": "/api/app/notification/list",
    "title": "Gamer Notification List",
    "version": "1.0.0",
    "name": "Gamer_Notification_List",
    "group": "Notification",
    "filename": "src/controllers/User/NotificationController.ts",
    "groupTitle": "Notification"
  },
  {
    "type": "post",
    "url": "/api/app/notification/read/:id?",
    "title": "Gamer Read Notification",
    "version": "1.0.0",
    "name": "Gamer_Read_Notification",
    "group": "Notification",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "notificationId",
            "description": "<p>Notification Id (Id is Optional! if given then read only that notification if not then read all notifcation).</p>"
          }
        ]
      }
    },
    "filename": "src/controllers/User/NotificationController.ts",
    "groupTitle": "Notification"
  },
  {
    "type": "post",
    "url": "/api/app/order/cancel/:id",
    "title": "Cancel Order",
    "version": "1.0.0",
    "name": "Cancel_Order",
    "group": "Order",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "id",
            "description": "<p>Order Id</p>"
          }
        ]
      }
    },
    "filename": "src/controllers/User/OrderController.ts",
    "groupTitle": "Order"
  },
  {
    "type": "get",
    "url": "/api/app/order/order-history",
    "title": "Order history",
    "version": "1.0.0",
    "name": "Order_History",
    "group": "Order",
    "filename": "src/controllers/User/OrderController.ts",
    "groupTitle": "Order"
  },
  {
    "type": "post",
    "url": "/api/app/order/place",
    "title": "Place Order",
    "version": "1.0.0",
    "name": "Place_Order",
    "group": "Order",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "cartId",
            "description": "<p>Cart Id</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "addressId",
            "description": "<p>Address Id.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "cardId",
            "description": "<p>Card Id.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "method",
            "description": "<p>Payment Method.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Normal-addItem-Request-Example:",
          "content": "{\"productId\":\"\",\"quantity\":0}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/OrderController.ts",
    "groupTitle": "Order"
  },
  {
    "type": "post",
    "url": "/api/app/review/rate",
    "title": "Add a Review",
    "version": "1.0.0",
    "name": "AddReview",
    "group": "Review",
    "description": "<p>Allows users to review a product, service, or vendor/designer. Users can only submit a review if their order status is 'delivered'.</p>",
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "Number",
            "size": "1-5",
            "optional": false,
            "field": "rating",
            "description": "<p>Rating between 1 and 5.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "review",
            "description": "<p>Optional review text.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "serviceId",
            "description": "<p>Service ID (required if reviewing a service).</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "productId",
            "description": "<p>Product ID (required if reviewing a product).</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "storeId",
            "description": "<p>Store ID of the vendor/designer being reviewed.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Review Request Example:",
          "content": "{\n  \"rating\": 5,\n  \"review\": \"Amazing service!\",\n  \"serviceId\": \"65a3f0c7d90d6e001e5a88a1\",\n  \"storeId\": \"65a2e4c7d90d6e001e5a88b3\"\n}",
          "type": "json"
        }
      ]
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Review details.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"Review added successfully!\",\n  \"data\": {\n    \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n    \"rating\": 5,\n    \"review\": \"Amazing service!\",\n    \"serviceId\": \"65a3f0c7d90d6e001e5a88a1\",\n    \"storeId\": \"65a2e4c7d90d6e001e5a88b3\",\n    \"userId\": \"65a2e4c7d90d6e001e5a88b5\",\n    \"created_at\": \"2025-03-12T12:34:56.789Z\"\n  }\n}",
          "type": "json"
        }
      ]
    },
    "error": {
      "fields": {
        "400": [
          {
            "group": "400",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>false</p>"
          },
          {
            "group": "400",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Error message (e.g., &quot;You can only review a product/service after delivery.&quot;)</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Error Response (Unauthorized Review Attempt):",
          "content": "{\n  \"success\": false,\n  \"message\": \"You can only review a product/service after delivery.\"\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/ReviewController.ts",
    "groupTitle": "Review"
  },
  {
    "type": "get",
    "url": "/api/app/review/list",
    "title": "Get Reviews",
    "version": "1.0.0",
    "name": "GetReviews",
    "group": "Review",
    "description": "<p>Retrieves reviews for products, services, or vendors/designers with pagination and filtering.</p>",
    "header": {
      "fields": {
        "Header": [
          {
            "group": "Header",
            "type": "String",
            "optional": false,
            "field": "Authorization",
            "description": "<p>User's access token.</p>"
          }
        ]
      }
    },
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "serviceId",
            "description": "<p>Filter by Service ID (if reviewing a service).</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "productId",
            "description": "<p>Filter by Product ID (if reviewing a product).</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "storeId",
            "description": "<p>Filter by Store ID of the vendor/designer.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": true,
            "field": "type",
            "description": "<p>Filter by review type (optional).</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "page",
            "defaultValue": "1",
            "description": "<p>Page number for pagination (default: 1).</p>"
          },
          {
            "group": "Parameter",
            "type": "Number",
            "optional": true,
            "field": "limit",
            "defaultValue": "10",
            "description": "<p>Number of reviews per page (default: 10).</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Request Example:",
          "content": "{\n  \"serviceId\": \"65a3f0c7d90d6e001e5a88a1\",\n  \"storeId\": \"65a2e4c7d90d6e001e5a88b3\",\n  \"page\": 1,\n  \"limit\": 10\n}",
          "type": "json"
        }
      ]
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Boolean",
            "optional": false,
            "field": "success",
            "description": "<p>Request success status.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "message",
            "description": "<p>Success message.</p>"
          },
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "data",
            "description": "<p>Paginated review data.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success Response:",
          "content": "{\n  \"success\": true,\n  \"message\": \"Review fetched successfully!\",\n  \"data\": {\n    \"docs\": [\n      {\n        \"_id\": \"65b6e8d6e7a5c3f001e2a8c9\",\n        \"rating\": 5,\n        \"review\": \"Amazing service!\",\n        \"created_at\": \"2025-03-12T12:34:56.789Z\",\n        \"userDetails\": { \"name\": \"John Doe\", \"email\": \"johndoe@example.com\" },\n        \"storeDetails\": { \"name\": \"XYZ Store\" },\n        \"serviceDetails\": { \"name\": \"Haircut\" },\n        \"productDetails\": { \"name\": \"Shampoo\" }\n      }\n    ],\n    \"totalDocs\": 25,\n    \"limit\": 10,\n    \"totalPages\": 3,\n    \"page\": 1,\n    \"pagingCounter\": 1,\n    \"hasPrevPage\": false,\n    \"hasNextPage\": true,\n    \"prevPage\": null,\n    \"nextPage\": 2\n  }\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/ReviewController.ts",
    "groupTitle": "Review"
  },
  {
    "type": "post",
    "url": "/api/app/booking/book-service",
    "title": "Book a Service",
    "version": "1.0.0",
    "name": "BookService",
    "group": "Service-Booking",
    "permission": [
      {
        "name": "user"
      }
    ],
    "parameter": {
      "fields": {
        "Parameter": [
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "serviceId",
            "description": "<p>The ID of the service to book.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "note",
            "description": "<p>Any additional note for the booking.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "date",
            "description": "<p>The date of the service booking.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "slot",
            "description": "<p>The time slot for the service.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "cardId",
            "description": "<p>(Optional) The ID of the payment card if payment method is &quot;card&quot;.</p>"
          },
          {
            "group": "Parameter",
            "type": "String",
            "optional": false,
            "field": "paymentmethod",
            "description": "<p>The payment method used for the booking, e.g., &quot;card&quot; or &quot;wallet&quot;.</p>"
          }
        ]
      }
    },
    "success": {
      "fields": {
        "Success 200": [
          {
            "group": "Success 200",
            "type": "Object",
            "optional": false,
            "field": "booking",
            "description": "<p>The booking details.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "booking.bookingId",
            "description": "<p>The unique ID of the booking.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "booking.userId",
            "description": "<p>The user ID who made the booking.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "booking.serviceId",
            "description": "<p>The ID of the booked service.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "booking.designerId",
            "description": "<p>The designer ID associated with the service.</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "booking.bookingStatus",
            "description": "<p>The status of the booking (e.g., &quot;pending&quot;).</p>"
          },
          {
            "group": "Success 200",
            "type": "String",
            "optional": false,
            "field": "booking.paymentmethod",
            "description": "<p>The payment method used.</p>"
          },
          {
            "group": "Success 200",
            "type": "Number",
            "optional": false,
            "field": "booking.amount",
            "description": "<p>The amount for the service booking.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Success-Response:",
          "content": "HTTP/1.1 200 OK\n{\n  \"status\": 200,\n  \"statusText\": \"SUCCESS\",\n  \"message\": \"Service Booked Successfully!\",\n  \"data\": {\n    \"bookingId\": \"852000\",\n    \"userId\": \"123456\",\n    \"serviceId\": \"789\",\n    \"designerId\": \"987\",\n    \"bookingStatus\": \"pending\",\n    \"paymentmethod\": \"card\",\n    \"amount\": 100\n  },\n  \"exeTime\": 15000\n}",
          "type": "json"
        }
      ]
    },
    "error": {
      "fields": {
        "Error 4xx": [
          {
            "group": "Error 4xx",
            "type": "Object",
            "optional": false,
            "field": "error",
            "description": "<p>The error response.</p>"
          },
          {
            "group": "Error 4xx",
            "type": "String",
            "optional": false,
            "field": "error.message",
            "description": "<p>Error message describing what went wrong.</p>"
          },
          {
            "group": "Error 4xx",
            "type": "Number",
            "optional": false,
            "field": "error.code",
            "description": "<p>Error code representing the failure reason.</p>"
          }
        ]
      },
      "examples": [
        {
          "title": "Error-Response:",
          "content": "HTTP/1.1 400 Bad Request\n{\n  \"status\": 400,\n  \"statusText\": \"ERROR\",\n  \"message\": \"Missing required fields!\"\n}",
          "type": "json"
        }
      ]
    },
    "filename": "src/controllers/User/BookingController.ts",
    "groupTitle": "Service-Booking"
  }
] });
