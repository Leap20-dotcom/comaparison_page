/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/firebase-college-data/route";
exports.ids = ["app/api/firebase-college-data/route"];
exports.modules = {

/***/ "(rsc)/./app/api/firebase-college-data/route.js":
/*!************************************************!*\
  !*** ./app/api/firebase-college-data/route.js ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ GET),\n/* harmony export */   POST: () => (/* binding */ POST)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var _lib_firebaseHelpers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/lib/firebaseHelpers */ \"(rsc)/./lib/firebaseHelpers.js\");\n// Firebase-based API route for user college data\n\n\nasync function GET(req) {\n    try {\n        // Extract the phone number from the URL query params\n        const { searchParams } = new URL(req.url);\n        const phone = searchParams.get('phone');\n        if (!phone) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: \"Phone number is required\"\n            }, {\n                status: 400\n            });\n        }\n        // Get user college data from Firebase\n        const data = await (0,_lib_firebaseHelpers__WEBPACK_IMPORTED_MODULE_1__.getUserCollegeData)(phone);\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json(data);\n    } catch (error) {\n        console.error(\"Error in GET request:\", error);\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: error.message\n        }, {\n            status: 500\n        });\n    }\n}\nasync function POST(req) {\n    try {\n        const body = await req.json();\n        const { phone, collegeOrder, notes, likedColleges } = body;\n        if (!phone) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: \"Phone number is required\"\n            }, {\n                status: 400\n            });\n        }\n        // Save data to Firebase\n        const result = await (0,_lib_firebaseHelpers__WEBPACK_IMPORTED_MODULE_1__.saveUserCollegeData)(phone, collegeOrder, notes, likedColleges);\n        if (result.success) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                message: \"Data saved successfully\"\n            });\n        } else {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: result.error\n            }, {\n                status: 500\n            });\n        }\n    } catch (error) {\n        console.error(\"Error in POST request:\", error);\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: error.message\n        }, {\n            status: 500\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL2ZpcmViYXNlLWNvbGxlZ2UtZGF0YS9yb3V0ZS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUEsaURBQWlEO0FBQ087QUFDd0I7QUFFekUsZUFBZUksSUFBSUMsR0FBRztJQUMzQixJQUFJO1FBQ0YscURBQXFEO1FBQ3JELE1BQU0sRUFBRUMsWUFBWSxFQUFFLEdBQUcsSUFBSUMsSUFBSUYsSUFBSUcsR0FBRztRQUN4QyxNQUFNQyxRQUFRSCxhQUFhSSxHQUFHLENBQUM7UUFFL0IsSUFBSSxDQUFDRCxPQUFPO1lBQ1YsT0FBT1IscURBQVlBLENBQUNVLElBQUksQ0FBQztnQkFBRUMsT0FBTztZQUEyQixHQUFHO2dCQUFFQyxRQUFRO1lBQUk7UUFDaEY7UUFFQSxzQ0FBc0M7UUFDdEMsTUFBTUMsT0FBTyxNQUFNWix3RUFBa0JBLENBQUNPO1FBRXRDLE9BQU9SLHFEQUFZQSxDQUFDVSxJQUFJLENBQUNHO0lBQzNCLEVBQUUsT0FBT0YsT0FBTztRQUNkRyxRQUFRSCxLQUFLLENBQUMseUJBQXlCQTtRQUN2QyxPQUFPWCxxREFBWUEsQ0FBQ1UsSUFBSSxDQUFDO1lBQUVDLE9BQU9BLE1BQU1JLE9BQU87UUFBQyxHQUFHO1lBQUVILFFBQVE7UUFBSTtJQUNuRTtBQUNGO0FBRU8sZUFBZUksS0FBS1osR0FBRztJQUM1QixJQUFJO1FBQ0YsTUFBTWEsT0FBTyxNQUFNYixJQUFJTSxJQUFJO1FBQzNCLE1BQU0sRUFBRUYsS0FBSyxFQUFFVSxZQUFZLEVBQUVDLEtBQUssRUFBRUMsYUFBYSxFQUFFLEdBQUdIO1FBRXRELElBQUksQ0FBQ1QsT0FBTztZQUNWLE9BQU9SLHFEQUFZQSxDQUFDVSxJQUFJLENBQUM7Z0JBQUVDLE9BQU87WUFBMkIsR0FBRztnQkFBRUMsUUFBUTtZQUFJO1FBQ2hGO1FBRUEsd0JBQXdCO1FBQ3hCLE1BQU1TLFNBQVMsTUFBTW5CLHlFQUFtQkEsQ0FBQ00sT0FBT1UsY0FBY0MsT0FBT0M7UUFFckUsSUFBSUMsT0FBT0MsT0FBTyxFQUFFO1lBQ2xCLE9BQU90QixxREFBWUEsQ0FBQ1UsSUFBSSxDQUFDO2dCQUFFSyxTQUFTO1lBQTBCO1FBQ2hFLE9BQU87WUFDTCxPQUFPZixxREFBWUEsQ0FBQ1UsSUFBSSxDQUFDO2dCQUFFQyxPQUFPVSxPQUFPVixLQUFLO1lBQUMsR0FBRztnQkFBRUMsUUFBUTtZQUFJO1FBQ2xFO0lBQ0YsRUFBRSxPQUFPRCxPQUFPO1FBQ2RHLFFBQVFILEtBQUssQ0FBQywwQkFBMEJBO1FBQ3hDLE9BQU9YLHFEQUFZQSxDQUFDVSxJQUFJLENBQUM7WUFBRUMsT0FBT0EsTUFBTUksT0FBTztRQUFDLEdBQUc7WUFBRUgsUUFBUTtRQUFJO0lBQ25FO0FBQ0YiLCJzb3VyY2VzIjpbIi9Vc2Vycy9ha3NoYXlrdW1hci9EZXNrdG9wL2NvbXBhcmlzb24gcGFnZS9hcHAvYXBpL2ZpcmViYXNlLWNvbGxlZ2UtZGF0YS9yb3V0ZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBGaXJlYmFzZS1iYXNlZCBBUEkgcm91dGUgZm9yIHVzZXIgY29sbGVnZSBkYXRhXG5pbXBvcnQgeyBOZXh0UmVxdWVzdCwgTmV4dFJlc3BvbnNlIH0gZnJvbSAnbmV4dC9zZXJ2ZXInO1xuaW1wb3J0IHsgZ2V0VXNlckNvbGxlZ2VEYXRhLCBzYXZlVXNlckNvbGxlZ2VEYXRhIH0gZnJvbSAnQC9saWIvZmlyZWJhc2VIZWxwZXJzJztcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIEdFVChyZXEpIHtcbiAgdHJ5IHtcbiAgICAvLyBFeHRyYWN0IHRoZSBwaG9uZSBudW1iZXIgZnJvbSB0aGUgVVJMIHF1ZXJ5IHBhcmFtc1xuICAgIGNvbnN0IHsgc2VhcmNoUGFyYW1zIH0gPSBuZXcgVVJMKHJlcS51cmwpO1xuICAgIGNvbnN0IHBob25lID0gc2VhcmNoUGFyYW1zLmdldCgncGhvbmUnKTtcbiAgICBcbiAgICBpZiAoIXBob25lKSB7XG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogXCJQaG9uZSBudW1iZXIgaXMgcmVxdWlyZWRcIiB9LCB7IHN0YXR1czogNDAwIH0pO1xuICAgIH1cbiAgICBcbiAgICAvLyBHZXQgdXNlciBjb2xsZWdlIGRhdGEgZnJvbSBGaXJlYmFzZVxuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBnZXRVc2VyQ29sbGVnZURhdGEocGhvbmUpO1xuICAgIFxuICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbihkYXRhKTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgaW4gR0VUIHJlcXVlc3Q6XCIsIGVycm9yKTtcbiAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogZXJyb3IubWVzc2FnZSB9LCB7IHN0YXR1czogNTAwIH0pO1xuICB9XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBQT1NUKHJlcSkge1xuICB0cnkge1xuICAgIGNvbnN0IGJvZHkgPSBhd2FpdCByZXEuanNvbigpO1xuICAgIGNvbnN0IHsgcGhvbmUsIGNvbGxlZ2VPcmRlciwgbm90ZXMsIGxpa2VkQ29sbGVnZXMgfSA9IGJvZHk7XG4gICAgXG4gICAgaWYgKCFwaG9uZSkge1xuICAgICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgZXJyb3I6IFwiUGhvbmUgbnVtYmVyIGlzIHJlcXVpcmVkXCIgfSwgeyBzdGF0dXM6IDQwMCB9KTtcbiAgICB9XG4gICAgXG4gICAgLy8gU2F2ZSBkYXRhIHRvIEZpcmViYXNlXG4gICAgY29uc3QgcmVzdWx0ID0gYXdhaXQgc2F2ZVVzZXJDb2xsZWdlRGF0YShwaG9uZSwgY29sbGVnZU9yZGVyLCBub3RlcywgbGlrZWRDb2xsZWdlcyk7XG4gICAgXG4gICAgaWYgKHJlc3VsdC5zdWNjZXNzKSB7XG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBtZXNzYWdlOiBcIkRhdGEgc2F2ZWQgc3VjY2Vzc2Z1bGx5XCIgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IGVycm9yOiByZXN1bHQuZXJyb3IgfSwgeyBzdGF0dXM6IDUwMCB9KTtcbiAgICB9XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGluIFBPU1QgcmVxdWVzdDpcIiwgZXJyb3IpO1xuICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IGVycm9yOiBlcnJvci5tZXNzYWdlIH0sIHsgc3RhdHVzOiA1MDAgfSk7XG4gIH1cbn1cbiJdLCJuYW1lcyI6WyJOZXh0UmVxdWVzdCIsIk5leHRSZXNwb25zZSIsImdldFVzZXJDb2xsZWdlRGF0YSIsInNhdmVVc2VyQ29sbGVnZURhdGEiLCJHRVQiLCJyZXEiLCJzZWFyY2hQYXJhbXMiLCJVUkwiLCJ1cmwiLCJwaG9uZSIsImdldCIsImpzb24iLCJlcnJvciIsInN0YXR1cyIsImRhdGEiLCJjb25zb2xlIiwibWVzc2FnZSIsIlBPU1QiLCJib2R5IiwiY29sbGVnZU9yZGVyIiwibm90ZXMiLCJsaWtlZENvbGxlZ2VzIiwicmVzdWx0Iiwic3VjY2VzcyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./app/api/firebase-college-data/route.js\n");

/***/ }),

/***/ "(rsc)/./lib/firebase.js":
/*!*************************!*\
  !*** ./lib/firebase.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   db: () => (/* binding */ db)\n/* harmony export */ });\n/* harmony import */ var firebase_app__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! firebase/app */ \"(rsc)/./node_modules/firebase/app/dist/index.mjs\");\n/* harmony import */ var firebase_firestore__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! firebase/firestore */ \"(rsc)/./node_modules/firebase/firestore/dist/index.mjs\");\n/* harmony import */ var firebase_analytics__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! firebase/analytics */ \"(rsc)/./node_modules/firebase/analytics/dist/index.mjs\");\n// Firebase configuration and initialization\n\n\n\n// Your web app's Firebase configuration\n// For Firebase JS SDK v7.20.0 and later, measurementId is optional\nconst firebaseConfig = {\n    apiKey: \"AIzaSyDoKJt8ety4aNMpRS0mKhjV6aC8gVMMJhQ\",\n    authDomain: \"college-recommendation-app.firebaseapp.com\",\n    projectId: \"college-recommendation-app\",\n    storageBucket: \"college-recommendation-app.firebasestorage.app\",\n    messagingSenderId: \"288021056027\",\n    appId: \"1:288021056027:web:b1d1d0706a723fd70986be\",\n    measurementId: \"G-3NP6KHBTZ6\"\n};\n// Initialize Firebase\nconst app = (0,firebase_app__WEBPACK_IMPORTED_MODULE_0__.initializeApp)(firebaseConfig);\n// Initialize Cloud Firestore and get a reference to the service\nconst db = (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_1__.getFirestore)(app);\n// Initialize Analytics (will only work in browser environment)\nlet analytics = null;\nif (false) {}\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvZmlyZWJhc2UuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBLDRDQUE0QztBQUNDO0FBQ0s7QUFDQTtBQUVsRCx3Q0FBd0M7QUFDeEMsbUVBQW1FO0FBQ25FLE1BQU1HLGlCQUFpQjtJQUNyQkMsUUFBUTtJQUNSQyxZQUFZO0lBQ1pDLFdBQVc7SUFDWEMsZUFBZTtJQUNmQyxtQkFBbUI7SUFDbkJDLE9BQU87SUFDUEMsZUFBZTtBQUNqQjtBQUVBLHNCQUFzQjtBQUN0QixNQUFNQyxNQUFNWCwyREFBYUEsQ0FBQ0c7QUFFMUIsZ0VBQWdFO0FBQ2hFLE1BQU1TLEtBQUtYLGdFQUFZQSxDQUFDVTtBQUV4QiwrREFBK0Q7QUFDL0QsSUFBSUUsWUFBWTtBQUNoQixJQUFJLEtBQTZCLEVBQUUsRUFNbEM7QUFFYSIsInNvdXJjZXMiOlsiL1VzZXJzL2Frc2hheWt1bWFyL0Rlc2t0b3AvY29tcGFyaXNvbiBwYWdlL2xpYi9maXJlYmFzZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBGaXJlYmFzZSBjb25maWd1cmF0aW9uIGFuZCBpbml0aWFsaXphdGlvblxuaW1wb3J0IHsgaW5pdGlhbGl6ZUFwcCB9IGZyb20gJ2ZpcmViYXNlL2FwcCc7XG5pbXBvcnQgeyBnZXRGaXJlc3RvcmUgfSBmcm9tICdmaXJlYmFzZS9maXJlc3RvcmUnO1xuaW1wb3J0IHsgZ2V0QW5hbHl0aWNzIH0gZnJvbSAnZmlyZWJhc2UvYW5hbHl0aWNzJztcblxuLy8gWW91ciB3ZWIgYXBwJ3MgRmlyZWJhc2UgY29uZmlndXJhdGlvblxuLy8gRm9yIEZpcmViYXNlIEpTIFNESyB2Ny4yMC4wIGFuZCBsYXRlciwgbWVhc3VyZW1lbnRJZCBpcyBvcHRpb25hbFxuY29uc3QgZmlyZWJhc2VDb25maWcgPSB7XG4gIGFwaUtleTogXCJBSXphU3lEb0tKdDhldHk0YU5NcFJTMG1LaGpWNmFDOGdWTU1KaFFcIixcbiAgYXV0aERvbWFpbjogXCJjb2xsZWdlLXJlY29tbWVuZGF0aW9uLWFwcC5maXJlYmFzZWFwcC5jb21cIixcbiAgcHJvamVjdElkOiBcImNvbGxlZ2UtcmVjb21tZW5kYXRpb24tYXBwXCIsXG4gIHN0b3JhZ2VCdWNrZXQ6IFwiY29sbGVnZS1yZWNvbW1lbmRhdGlvbi1hcHAuZmlyZWJhc2VzdG9yYWdlLmFwcFwiLFxuICBtZXNzYWdpbmdTZW5kZXJJZDogXCIyODgwMjEwNTYwMjdcIixcbiAgYXBwSWQ6IFwiMToyODgwMjEwNTYwMjc6d2ViOmIxZDFkMDcwNmE3MjNmZDcwOTg2YmVcIixcbiAgbWVhc3VyZW1lbnRJZDogXCJHLTNOUDZLSEJUWjZcIlxufTtcblxuLy8gSW5pdGlhbGl6ZSBGaXJlYmFzZVxuY29uc3QgYXBwID0gaW5pdGlhbGl6ZUFwcChmaXJlYmFzZUNvbmZpZyk7XG5cbi8vIEluaXRpYWxpemUgQ2xvdWQgRmlyZXN0b3JlIGFuZCBnZXQgYSByZWZlcmVuY2UgdG8gdGhlIHNlcnZpY2VcbmNvbnN0IGRiID0gZ2V0RmlyZXN0b3JlKGFwcCk7XG5cbi8vIEluaXRpYWxpemUgQW5hbHl0aWNzICh3aWxsIG9ubHkgd29yayBpbiBicm93c2VyIGVudmlyb25tZW50KVxubGV0IGFuYWx5dGljcyA9IG51bGw7XG5pZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgdHJ5IHtcbiAgICBhbmFseXRpY3MgPSBnZXRBbmFseXRpY3MoYXBwKTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiQW5hbHl0aWNzIGZhaWxlZCB0byBpbml0aWFsaXplOlwiLCBlcnJvcik7XG4gIH1cbn1cblxuZXhwb3J0IHsgZGIgfTtcbiJdLCJuYW1lcyI6WyJpbml0aWFsaXplQXBwIiwiZ2V0RmlyZXN0b3JlIiwiZ2V0QW5hbHl0aWNzIiwiZmlyZWJhc2VDb25maWciLCJhcGlLZXkiLCJhdXRoRG9tYWluIiwicHJvamVjdElkIiwic3RvcmFnZUJ1Y2tldCIsIm1lc3NhZ2luZ1NlbmRlcklkIiwiYXBwSWQiLCJtZWFzdXJlbWVudElkIiwiYXBwIiwiZGIiLCJhbmFseXRpY3MiLCJlcnJvciIsImNvbnNvbGUiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./lib/firebase.js\n");

/***/ }),

/***/ "(rsc)/./lib/firebaseHelpers.js":
/*!********************************!*\
  !*** ./lib/firebaseHelpers.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   addCollegeFact: () => (/* binding */ addCollegeFact),\n/* harmony export */   getUserCollegeData: () => (/* binding */ getUserCollegeData),\n/* harmony export */   saveUserCollegeData: () => (/* binding */ saveUserCollegeData),\n/* harmony export */   updateCollegeOrder: () => (/* binding */ updateCollegeOrder)\n/* harmony export */ });\n/* harmony import */ var firebase_firestore__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! firebase/firestore */ \"(rsc)/./node_modules/firebase/firestore/dist/index.mjs\");\n/* harmony import */ var _firebase__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./firebase */ \"(rsc)/./lib/firebase.js\");\n// Firebase database helper functions\n\n\n/**\n * Retrieves user's college data from Firestore\n * @param {string} phone - The user's phone number\n * @returns {Promise<Object>} - Object containing collegeOrder, notes, and likedColleges\n */ async function getUserCollegeData(phone) {\n    try {\n        if (!phone) return {\n            collegeOrder: [],\n            notes: {},\n            likedColleges: []\n        };\n        const docRef = (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.doc)(_firebase__WEBPACK_IMPORTED_MODULE_1__.db, \"userCollegeData\", phone);\n        const docSnap = await (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.getDoc)(docRef);\n        if (docSnap.exists()) {\n            const data = docSnap.data();\n            // Ensure likedColleges exists even if it's not in the database\n            if (!data.likedColleges) {\n                data.likedColleges = [];\n            }\n            return data;\n        } else {\n            return {\n                collegeOrder: [],\n                notes: {},\n                likedColleges: []\n            };\n        }\n    } catch (error) {\n        console.error(\"Error getting user college data:\", error);\n        return {\n            collegeOrder: [],\n            notes: {},\n            likedColleges: [],\n            error: error.message\n        };\n    }\n}\n/**\n * Saves user's college data to Firestore\n * @param {string} phone - The user's phone number\n * @param {Array} collegeOrder - Array of college IDs in order of preference\n * @param {Object} notes - Object mapping college IDs to array of notes/facts\n * @param {Array} likedColleges - Array of college IDs that are liked by the user\n * @returns {Promise<Object>} - Result of the operation\n */ async function saveUserCollegeData(phone, collegeOrder, notes, likedColleges = []) {\n    try {\n        if (!phone) return {\n            success: false,\n            error: \"No phone number provided\"\n        };\n        const docRef = (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.doc)(_firebase__WEBPACK_IMPORTED_MODULE_1__.db, \"userCollegeData\", phone);\n        const docSnap = await (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.getDoc)(docRef);\n        // Prepare data to save\n        const data = {\n            collegeOrder: Array.isArray(collegeOrder) ? collegeOrder : [],\n            notes: typeof notes === 'object' && notes !== null ? notes : {},\n            likedColleges: Array.isArray(likedColleges) ? likedColleges : []\n        };\n        // If document exists, update it; otherwise create it\n        if (docSnap.exists()) {\n            await (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.updateDoc)(docRef, data);\n        } else {\n            await (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.setDoc)(docRef, data);\n        }\n        return {\n            success: true\n        };\n    } catch (error) {\n        console.error(\"Error saving user college data:\", error);\n        return {\n            success: false,\n            error: error.message\n        };\n    }\n}\n/**\n * Updates the college order for a user\n * @param {string} phone - The user's phone number\n * @param {Array} collegeOrder - Array of college IDs in order of preference\n * @returns {Promise<Object>} - Result of the operation\n */ async function updateCollegeOrder(phone, collegeOrder) {\n    try {\n        if (!phone) return {\n            success: false,\n            error: \"No phone number provided\"\n        };\n        if (!Array.isArray(collegeOrder)) return {\n            success: false,\n            error: \"College order must be an array\"\n        };\n        const docRef = (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.doc)(_firebase__WEBPACK_IMPORTED_MODULE_1__.db, \"userCollegeData\", phone);\n        const docSnap = await (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.getDoc)(docRef);\n        // If document exists, update only the collegeOrder field\n        if (docSnap.exists()) {\n            await (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.updateDoc)(docRef, {\n                collegeOrder\n            });\n        } else {\n            // Create new document with college order and empty notes\n            await (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.setDoc)(docRef, {\n                collegeOrder,\n                notes: {}\n            });\n        }\n        return {\n            success: true\n        };\n    } catch (error) {\n        console.error(\"Error updating college order:\", error);\n        return {\n            success: false,\n            error: error.message\n        };\n    }\n}\n/**\n * Adds a fact/USP for a specific college\n * @param {string} phone - The user's phone number\n * @param {string} collegeId - ID of the college\n * @param {string} fact - The fact/USP to add\n * @returns {Promise<Object>} - Result of the operation\n */ async function addCollegeFact(phone, collegeId, fact) {\n    try {\n        if (!phone) return {\n            success: false,\n            error: \"No phone number provided\"\n        };\n        if (!collegeId) return {\n            success: false,\n            error: \"No college ID provided\"\n        };\n        if (!fact) return {\n            success: false,\n            error: \"No fact provided\"\n        };\n        const docRef = (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.doc)(_firebase__WEBPACK_IMPORTED_MODULE_1__.db, \"userCollegeData\", phone);\n        const docSnap = await (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.getDoc)(docRef);\n        let notes = {};\n        if (docSnap.exists()) {\n            // Get existing notes or initialize empty object\n            notes = docSnap.data().notes || {};\n        }\n        // Initialize college notes array if it doesn't exist\n        if (!notes[collegeId]) {\n            notes[collegeId] = [];\n        }\n        // Add the new fact\n        notes[collegeId].push(fact);\n        // Update document with new notes\n        if (docSnap.exists()) {\n            await (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.updateDoc)(docRef, {\n                notes\n            });\n        } else {\n            // Create new document with empty college order and the new note\n            await (0,firebase_firestore__WEBPACK_IMPORTED_MODULE_0__.setDoc)(docRef, {\n                collegeOrder: [],\n                notes\n            });\n        }\n        return {\n            success: true\n        };\n    } catch (error) {\n        console.error(\"Error adding college fact:\", error);\n        return {\n            success: false,\n            error: error.message\n        };\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QSxPQUFPO1lBQUVVLFNBQVM7UUFBSztJQUN6QixFQUFFLE9BQU9KLE9BQU87UUFDZEMsUUFBUUQsS0FBSyxDQUFDLDhCQUE4QkE7UUFDNUMsT0FBTztZQUFFSSxTQUFTO1lBQU9KLE9BQU9BLE1BQU1FLE9BQU87UUFBQztJQUNoRDtBQUNGIiwic291cmNlcyI6WyIvVXNlcnMvYWtzaGF5a3VtYXIvRGVza3RvcC9jb21wYXJpc29uIHBhZ2UvbGliL2ZpcmViYXNlSGVscGVycy5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBGaXJlYmFzZSBkYXRhYmFzZSBoZWxwZXIgZnVuY3Rpb25zXG5pbXBvcnQgeyBkb2MsIGdldERvYywgc2V0RG9jLCB1cGRhdGVEb2MgfSBmcm9tICdmaXJlYmFzZS9maXJlc3RvcmUnO1xuaW1wb3J0IHsgZGIgfSBmcm9tICcuL2ZpcmViYXNlJztcblxuLyoqXG4gKiBSZXRyaWV2ZXMgdXNlcidzIGNvbGxlZ2UgZGF0YSBmcm9tIEZpcmVzdG9yZVxuICogQHBhcmFtIHtzdHJpbmd9IHBob25lIC0gVGhlIHVzZXIncyBwaG9uZSBudW1iZXJcbiAqIEByZXR1cm5zIHtQcm9taXNlPE9iamVjdD59IC0gT2JqZWN0IGNvbnRhaW5pbmcgY29sbGVnZU9yZGVyLCBub3RlcywgYW5kIGxpa2VkQ29sbGVnZXNcbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldFVzZXJDb2xsZWdlRGF0YShwaG9uZSkge1xuICB0cnkge1xuICAgIGlmICghcGhvbmUpIHJldHVybiB7IGNvbGxlZ2VPcmRlcjogW10sIG5vdGVzOiB7fSwgbGlrZWRDb2xsZWdlczogW10gfTtcbiAgICBcbiAgICBjb25zdCBkb2NSZWYgPSBkb2MoZGIsIFwidXNlckNvbGxlZ2VEYXRhXCIsIHBob25lKTtcbiAgICBjb25zdCBkb2NTbmFwID0gYXdhaXQgZ2V0RG9jKGRvY1JlZik7XG4gICAgXG4gICAgaWYgKGRvY1NuYXAuZXhpc3RzKCkpIHtcbiAgICAgIGNvbnN0IGRhdGEgPSBkb2NTbmFwLmRhdGEoKTtcbiAgICAgIC8vIEVuc3VyZSBsaWtlZENvbGxlZ2VzIGV4aXN0cyBldmVuIGlmIGl0J3Mgbm90IGluIHRoZSBkYXRhYmFzZVxuICAgICAgaWYgKCFkYXRhLmxpa2VkQ29sbGVnZXMpIHtcbiAgICAgICAgZGF0YS5saWtlZENvbGxlZ2VzID0gW107XG4gICAgICB9XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmV0dXJuIHsgY29sbGVnZU9yZGVyOiBbXSwgbm90ZXM6IHt9LCBsaWtlZENvbGxlZ2VzOiBbXSB9O1xuICAgIH1cbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgZ2V0dGluZyB1c2VyIGNvbGxlZ2UgZGF0YTpcIiwgZXJyb3IpO1xuICAgIHJldHVybiB7IGNvbGxlZ2VPcmRlcjogW10sIG5vdGVzOiB7fSwgbGlrZWRDb2xsZWdlczogW10sIGVycm9yOiBlcnJvci5tZXNzYWdlIH07XG4gIH1cbn1cblxuLyoqXG4gKiBTYXZlcyB1c2VyJ3MgY29sbGVnZSBkYXRhIHRvIEZpcmVzdG9yZVxuICogQHBhcmFtIHtzdHJpbmd9IHBob25lIC0gVGhlIHVzZXIncyBwaG9uZSBudW1iZXJcbiAqIEBwYXJhbSB7QXJyYXl9IGNvbGxlZ2VPcmRlciAtIEFycmF5IG9mIGNvbGxlZ2UgSURzIGluIG9yZGVyIG9mIHByZWZlcmVuY2VcbiAqIEBwYXJhbSB7T2JqZWN0fSBub3RlcyAtIE9iamVjdCBtYXBwaW5nIGNvbGxlZ2UgSURzIHRvIGFycmF5IG9mIG5vdGVzL2ZhY3RzXG4gKiBAcGFyYW0ge0FycmF5fSBsaWtlZENvbGxlZ2VzIC0gQXJyYXkgb2YgY29sbGVnZSBJRHMgdGhhdCBhcmUgbGlrZWQgYnkgdGhlIHVzZXJcbiAqIEByZXR1cm5zIHtQcm9taXNlPE9iamVjdD59IC0gUmVzdWx0IG9mIHRoZSBvcGVyYXRpb25cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVVc2VyQ29sbGVnZURhdGEocGhvbmUsIGNvbGxlZ2VPcmRlciwgbm90ZXMsIGxpa2VkQ29sbGVnZXMgPSBbXSkge1xuICB0cnkge1xuICAgIGlmICghcGhvbmUpIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogXCJObyBwaG9uZSBudW1iZXIgcHJvdmlkZWRcIiB9O1xuICAgIFxuICAgIGNvbnN0IGRvY1JlZiA9IGRvYyhkYiwgXCJ1c2VyQ29sbGVnZURhdGFcIiwgcGhvbmUpO1xuICAgIGNvbnN0IGRvY1NuYXAgPSBhd2FpdCBnZXREb2MoZG9jUmVmKTtcbiAgICBcbiAgICAvLyBQcmVwYXJlIGRhdGEgdG8gc2F2ZVxuICAgIGNvbnN0IGRhdGEgPSB7XG4gICAgICBjb2xsZWdlT3JkZXI6IEFycmF5LmlzQXJyYXkoY29sbGVnZU9yZGVyKSA/IGNvbGxlZ2VPcmRlciA6IFtdLFxuICAgICAgbm90ZXM6IHR5cGVvZiBub3RlcyA9PT0gJ29iamVjdCcgJiYgbm90ZXMgIT09IG51bGwgPyBub3RlcyA6IHt9LFxuICAgICAgbGlrZWRDb2xsZWdlczogQXJyYXkuaXNBcnJheShsaWtlZENvbGxlZ2VzKSA/IGxpa2VkQ29sbGVnZXMgOiBbXVxuICAgIH07XG4gICAgXG4gICAgLy8gSWYgZG9jdW1lbnQgZXhpc3RzLCB1cGRhdGUgaXQ7IG90aGVyd2lzZSBjcmVhdGUgaXRcbiAgICBpZiAoZG9jU25hcC5leGlzdHMoKSkge1xuICAgICAgYXdhaXQgdXBkYXRlRG9jKGRvY1JlZiwgZGF0YSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGF3YWl0IHNldERvYyhkb2NSZWYsIGRhdGEpO1xuICAgIH1cbiAgICBcbiAgICByZXR1cm4geyBzdWNjZXNzOiB0cnVlIH07XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIHNhdmluZyB1c2VyIGNvbGxlZ2UgZGF0YTpcIiwgZXJyb3IpO1xuICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogZXJyb3IubWVzc2FnZSB9O1xuICB9XG59XG5cbi8qKlxuICogVXBkYXRlcyB0aGUgY29sbGVnZSBvcmRlciBmb3IgYSB1c2VyXG4gKiBAcGFyYW0ge3N0cmluZ30gcGhvbmUgLSBUaGUgdXNlcidzIHBob25lIG51bWJlclxuICogQHBhcmFtIHtBcnJheX0gY29sbGVnZU9yZGVyIC0gQXJyYXkgb2YgY29sbGVnZSBJRHMgaW4gb3JkZXIgb2YgcHJlZmVyZW5jZVxuICogQHJldHVybnMge1Byb21pc2U8T2JqZWN0Pn0gLSBSZXN1bHQgb2YgdGhlIG9wZXJhdGlvblxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXBkYXRlQ29sbGVnZU9yZGVyKHBob25lLCBjb2xsZWdlT3JkZXIpIHtcbiAgdHJ5IHtcbiAgICBpZiAoIXBob25lKSByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IFwiTm8gcGhvbmUgbnVtYmVyIHByb3ZpZGVkXCIgfTtcbiAgICBpZiAoIUFycmF5LmlzQXJyYXkoY29sbGVnZU9yZGVyKSkgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBcIkNvbGxlZ2Ugb3JkZXIgbXVzdCBiZSBhbiBhcnJheVwiIH07XG4gICAgXG4gICAgY29uc3QgZG9jUmVmID0gZG9jKGRiLCBcInVzZXJDb2xsZWdlRGF0YVwiLCBwaG9uZSk7XG4gICAgY29uc3QgZG9jU25hcCA9IGF3YWl0IGdldERvYyhkb2NSZWYpO1xuICAgIFxuICAgIC8vIElmIGRvY3VtZW50IGV4aXN0cywgdXBkYXRlIG9ubHkgdGhlIGNvbGxlZ2VPcmRlciBmaWVsZFxuICAgIGlmIChkb2NTbmFwLmV4aXN0cygpKSB7XG4gICAgICBhd2FpdCB1cGRhdGVEb2MoZG9jUmVmLCB7IGNvbGxlZ2VPcmRlciB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gQ3JlYXRlIG5ldyBkb2N1bWVudCB3aXRoIGNvbGxlZ2Ugb3JkZXIgYW5kIGVtcHR5IG5vdGVzXG4gICAgICBhd2FpdCBzZXREb2MoZG9jUmVmLCB7IGNvbGxlZ2VPcmRlciwgbm90ZXM6IHt9IH0pO1xuICAgIH1cbiAgICBcbiAgICByZXR1cm4geyBzdWNjZXNzOiB0cnVlIH07XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIHVwZGF0aW5nIGNvbGxlZ2Ugb3JkZXI6XCIsIGVycm9yKTtcbiAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IGVycm9yLm1lc3NhZ2UgfTtcbiAgfVxufVxuXG4vKipcbiAqIEFkZHMgYSBmYWN0L1VTUCBmb3IgYSBzcGVjaWZpYyBjb2xsZWdlXG4gKiBAcGFyYW0ge3N0cmluZ30gcGhvbmUgLSBUaGUgdXNlcidzIHBob25lIG51bWJlclxuICogQHBhcmFtIHtzdHJpbmd9IGNvbGxlZ2VJZCAtIElEIG9mIHRoZSBjb2xsZWdlXG4gKiBAcGFyYW0ge3N0cmluZ30gZmFjdCAtIFRoZSBmYWN0L1VTUCB0byBhZGRcbiAqIEByZXR1cm5zIHtQcm9taXNlPE9iamVjdD59IC0gUmVzdWx0IG9mIHRoZSBvcGVyYXRpb25cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGFkZENvbGxlZ2VGYWN0KHBob25lLCBjb2xsZWdlSWQsIGZhY3QpIHtcbiAgdHJ5IHtcbiAgICBpZiAoIXBob25lKSByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IFwiTm8gcGhvbmUgbnVtYmVyIHByb3ZpZGVkXCIgfTtcbiAgICBpZiAoIWNvbGxlZ2VJZCkgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBcIk5vIGNvbGxlZ2UgSUQgcHJvdmlkZWRcIiB9O1xuICAgIGlmICghZmFjdCkgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBcIk5vIGZhY3QgcHJvdmlkZWRcIiB9O1xuICAgIFxuICAgIGNvbnN0IGRvY1JlZiA9IGRvYyhkYiwgXCJ1c2VyQ29sbGVnZURhdGFcIiwgcGhvbmUpO1xuICAgIGNvbnN0IGRvY1NuYXAgPSBhd2FpdCBnZXREb2MoZG9jUmVmKTtcbiAgICBcbiAgICBsZXQgbm90ZXMgPSB7fTtcbiAgICBcbiAgICBpZiAoZG9jU25hcC5leGlzdHMoKSkge1xuICAgICAgLy8gR2V0IGV4aXN0aW5nIG5vdGVzIG9yIGluaXRpYWxpemUgZW1wdHkgb2JqZWN0XG4gICAgICBub3RlcyA9IGRvY1NuYXAuZGF0YSgpLm5vdGVzIHx8IHt9O1xuICAgIH1cbiAgICBcbiAgICAvLyBJbml0aWFsaXplIGNvbGxlZ2Ugbm90ZXMgYXJyYXkgaWYgaXQgZG9lc24ndCBleGlzdFxuICAgIGlmICghbm90ZXNbY29sbGVnZUlkXSkge1xuICAgICAgbm90ZXNbY29sbGVnZUlkXSA9IFtdO1xuICAgIH1cbiAgICBcbiAgICAvLyBBZGQgdGhlIG5ldyBmYWN0XG4gICAgbm90ZXNbY29sbGVnZUlkXS5wdXNoKGZhY3QpO1xuICAgIFxuICAgIC8vIFVwZGF0ZSBkb2N1bWVudCB3aXRoIG5ldyBub3Rlc1xuICAgIGlmIChkb2NTbmFwLmV4aXN0cygpKSB7XG4gICAgICBhd2FpdCB1cGRhdGVEb2MoZG9jUmVmLCB7IG5vdGVzIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBDcmVhdGUgbmV3IGRvY3VtZW50IHdpdGggZW1wdHkgY29sbGVnZSBvcmRlciBhbmQgdGhlIG5ldyBub3RlXG4gICAgICBhd2FpdCBzZXREb2MoZG9jUmVmLCB7IGNvbGxlZ2VPcmRlcjogW10sIG5vdGVzIH0pO1xuICAgIH1cbiAgICBcbiAgICByZXR1cm4geyBzdWNjZXNzOiB0cnVlIH07XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkVycm9yIGFkZGluZyBjb2xsZWdlIGZhY3Q6XCIsIGVycm9yKTtcbiAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IGVycm9yLm1lc3NhZ2UgfTtcbiAgfVxufVxuIl0sIm5hbWVzIjpbImRvYyIsImdldERvYyIsInNldERvYyIsInVwZGF0ZURvYyIsImRiIiwiZ2V0VXNlckNvbGxlZ2VEYXRhIiwicGhvbmUiLCJjb2xsZWdlT3JkZXIiLCJub3RlcyIsImxpa2VkQ29sbGVnZXMiLCJkb2NSZWYiLCJkb2NTbmFwIiwiZXhpc3RzIiwiZGF0YSIsImVycm9yIiwiY29uc29sZSIsIm1lc3NhZ2UiLCJzYXZlVXNlckNvbGxlZ2VEYXRhIiwic3VjY2VzcyIsIkFycmF5IiwiaXNBcnJheSIsInVwZGF0ZUNvbGxlZ2VPcmRlciIsImFkZENvbGxlZ2VGYWN0IiwiY29sbGVnZUlkIiwiZmFjdCIsInB1c2giXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./lib/firebaseHelpers.js\n");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Ffirebase-college-data%2Froute&page=%2Fapi%2Ffirebase-college-data%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Ffirebase-college-data%2Froute.js&appDir=%2FUsers%2Fakshaykumar%2FDesktop%2Fcomparison%20page%2Fapp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=%2FUsers%2Fakshaykumar%2FDesktop%2Fcomparison%20page&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Ffirebase-college-data%2Froute&page=%2Fapi%2Ffirebase-college-data%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Ffirebase-college-data%2Froute.js&appDir=%2FUsers%2Fakshaykumar%2FDesktop%2Fcomparison%20page%2Fapp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=%2FUsers%2Fakshaykumar%2FDesktop%2Fcomparison%20page&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   workAsyncStorage: () => (/* binding */ workAsyncStorage),\n/* harmony export */   workUnitAsyncStorage: () => (/* binding */ workUnitAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/route-kind */ \"(rsc)/./node_modules/next/dist/server/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _Users_akshaykumar_Desktop_comparison_page_app_api_firebase_college_data_route_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/firebase-college-data/route.js */ \"(rsc)/./app/api/firebase-college-data/route.js\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/firebase-college-data/route\",\n        pathname: \"/api/firebase-college-data\",\n        filename: \"route\",\n        bundlePath: \"app/api/firebase-college-data/route\"\n    },\n    resolvedPagePath: \"/Users/akshaykumar/Desktop/comparison page/app/api/firebase-college-data/route.js\",\n    nextConfigOutput,\n    userland: _Users_akshaykumar_Desktop_comparison_page_app_api_firebase_college_data_route_js__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { workAsyncStorage, workUnitAsyncStorage, serverHooks } = routeModule;\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        workAsyncStorage,\n        workUnitAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIvaW5kZXguanM/bmFtZT1hcHAlMkZhcGklMkZmaXJlYmFzZS1jb2xsZWdlLWRhdGElMkZyb3V0ZSZwYWdlPSUyRmFwaSUyRmZpcmViYXNlLWNvbGxlZ2UtZGF0YSUyRnJvdXRlJmFwcFBhdGhzPSZwYWdlUGF0aD1wcml2YXRlLW5leHQtYXBwLWRpciUyRmFwaSUyRmZpcmViYXNlLWNvbGxlZ2UtZGF0YSUyRnJvdXRlLmpzJmFwcERpcj0lMkZVc2VycyUyRmFrc2hheWt1bWFyJTJGRGVza3RvcCUyRmNvbXBhcmlzb24lMjBwYWdlJTJGYXBwJnBhZ2VFeHRlbnNpb25zPXRzeCZwYWdlRXh0ZW5zaW9ucz10cyZwYWdlRXh0ZW5zaW9ucz1qc3gmcGFnZUV4dGVuc2lvbnM9anMmcm9vdERpcj0lMkZVc2VycyUyRmFrc2hheWt1bWFyJTJGRGVza3RvcCUyRmNvbXBhcmlzb24lMjBwYWdlJmlzRGV2PXRydWUmdHNjb25maWdQYXRoPXRzY29uZmlnLmpzb24mYmFzZVBhdGg9JmFzc2V0UHJlZml4PSZuZXh0Q29uZmlnT3V0cHV0PSZwcmVmZXJyZWRSZWdpb249Jm1pZGRsZXdhcmVDb25maWc9ZTMwJTNEISIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7OztBQUErRjtBQUN2QztBQUNxQjtBQUNpQztBQUM5RztBQUNBO0FBQ0E7QUFDQSx3QkFBd0IseUdBQW1CO0FBQzNDO0FBQ0EsY0FBYyxrRUFBUztBQUN2QjtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0EsWUFBWTtBQUNaLENBQUM7QUFDRDtBQUNBO0FBQ0E7QUFDQSxRQUFRLHNEQUFzRDtBQUM5RDtBQUNBLFdBQVcsNEVBQVc7QUFDdEI7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUMwRjs7QUFFMUYiLCJzb3VyY2VzIjpbIiJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBBcHBSb3V0ZVJvdXRlTW9kdWxlIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvcm91dGUtbW9kdWxlcy9hcHAtcm91dGUvbW9kdWxlLmNvbXBpbGVkXCI7XG5pbXBvcnQgeyBSb3V0ZUtpbmQgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9yb3V0ZS1raW5kXCI7XG5pbXBvcnQgeyBwYXRjaEZldGNoIGFzIF9wYXRjaEZldGNoIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvbGliL3BhdGNoLWZldGNoXCI7XG5pbXBvcnQgKiBhcyB1c2VybGFuZCBmcm9tIFwiL1VzZXJzL2Frc2hheWt1bWFyL0Rlc2t0b3AvY29tcGFyaXNvbiBwYWdlL2FwcC9hcGkvZmlyZWJhc2UtY29sbGVnZS1kYXRhL3JvdXRlLmpzXCI7XG4vLyBXZSBpbmplY3QgdGhlIG5leHRDb25maWdPdXRwdXQgaGVyZSBzbyB0aGF0IHdlIGNhbiB1c2UgdGhlbSBpbiB0aGUgcm91dGVcbi8vIG1vZHVsZS5cbmNvbnN0IG5leHRDb25maWdPdXRwdXQgPSBcIlwiXG5jb25zdCByb3V0ZU1vZHVsZSA9IG5ldyBBcHBSb3V0ZVJvdXRlTW9kdWxlKHtcbiAgICBkZWZpbml0aW9uOiB7XG4gICAgICAgIGtpbmQ6IFJvdXRlS2luZC5BUFBfUk9VVEUsXG4gICAgICAgIHBhZ2U6IFwiL2FwaS9maXJlYmFzZS1jb2xsZWdlLWRhdGEvcm91dGVcIixcbiAgICAgICAgcGF0aG5hbWU6IFwiL2FwaS9maXJlYmFzZS1jb2xsZWdlLWRhdGFcIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL2ZpcmViYXNlLWNvbGxlZ2UtZGF0YS9yb3V0ZVwiXG4gICAgfSxcbiAgICByZXNvbHZlZFBhZ2VQYXRoOiBcIi9Vc2Vycy9ha3NoYXlrdW1hci9EZXNrdG9wL2NvbXBhcmlzb24gcGFnZS9hcHAvYXBpL2ZpcmViYXNlLWNvbGxlZ2UtZGF0YS9yb3V0ZS5qc1wiLFxuICAgIG5leHRDb25maWdPdXRwdXQsXG4gICAgdXNlcmxhbmRcbn0pO1xuLy8gUHVsbCBvdXQgdGhlIGV4cG9ydHMgdGhhdCB3ZSBuZWVkIHRvIGV4cG9zZSBmcm9tIHRoZSBtb2R1bGUuIFRoaXMgc2hvdWxkXG4vLyBiZSBlbGltaW5hdGVkIHdoZW4gd2UndmUgbW92ZWQgdGhlIG90aGVyIHJvdXRlcyB0byB0aGUgbmV3IGZvcm1hdC4gVGhlc2Vcbi8vIGFyZSB1c2VkIHRvIGhvb2sgaW50byB0aGUgcm91dGUuXG5jb25zdCB7IHdvcmtBc3luY1N0b3JhZ2UsIHdvcmtVbml0QXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcyB9ID0gcm91dGVNb2R1bGU7XG5mdW5jdGlvbiBwYXRjaEZldGNoKCkge1xuICAgIHJldHVybiBfcGF0Y2hGZXRjaCh7XG4gICAgICAgIHdvcmtBc3luY1N0b3JhZ2UsXG4gICAgICAgIHdvcmtVbml0QXN5bmNTdG9yYWdlXG4gICAgfSk7XG59XG5leHBvcnQgeyByb3V0ZU1vZHVsZSwgd29ya0FzeW5jU3RvcmFnZSwgd29ya1VuaXRBc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzLCBwYXRjaEZldGNoLCAgfTtcblxuLy8jIHNvdXJjZU1hcHBpbmdVUkw9YXBwLXJvdXRlLmpzLm1hcCJdLCJuYW1lcyI6W10sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Ffirebase-college-data%2Froute&page=%2Fapi%2Ffirebase-college-data%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Ffirebase-college-data%2Froute.js&appDir=%2FUsers%2Fakshaykumar%2FDesktop%2Fcomparison%20page%2Fapp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=%2FUsers%2Fakshaykumar%2FDesktop%2Fcomparison%20page&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "(ssr)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "../app-render/after-task-async-storage.external":
/*!***********************************************************************************!*\
  !*** external "next/dist/server/app-render/after-task-async-storage.external.js" ***!
  \***********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/after-task-async-storage.external.js");

/***/ }),

/***/ "../app-render/work-async-storage.external":
/*!*****************************************************************************!*\
  !*** external "next/dist/server/app-render/work-async-storage.external.js" ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-async-storage.external.js");

/***/ }),

/***/ "./work-unit-async-storage.external":
/*!**********************************************************************************!*\
  !*** external "next/dist/server/app-render/work-unit-async-storage.external.js" ***!
  \**********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-unit-async-storage.external.js");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("crypto");

/***/ }),

/***/ "dns":
/*!**********************!*\
  !*** external "dns" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("dns");

/***/ }),

/***/ "events":
/*!*************************!*\
  !*** external "events" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("events");

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

"use strict";
module.exports = require("fs");

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("http");

/***/ }),

/***/ "http2":
/*!************************!*\
  !*** external "http2" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("http2");

/***/ }),

/***/ "net":
/*!**********************!*\
  !*** external "net" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("net");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "os":
/*!*********************!*\
  !*** external "os" ***!
  \*********************/
/***/ ((module) => {

"use strict";
module.exports = require("os");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("path");

/***/ }),

/***/ "process":
/*!**************************!*\
  !*** external "process" ***!
  \**************************/
/***/ ((module) => {

"use strict";
module.exports = require("process");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("stream");

/***/ }),

/***/ "tls":
/*!**********************!*\
  !*** external "tls" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("tls");

/***/ }),

/***/ "url":
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("url");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("util");

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("zlib");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/@grpc","vendor-chunks/protobufjs","vendor-chunks/@protobufjs","vendor-chunks/@firebase","vendor-chunks/firebase","vendor-chunks/idb","vendor-chunks/long","vendor-chunks/lodash.camelcase"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Ffirebase-college-data%2Froute&page=%2Fapi%2Ffirebase-college-data%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Ffirebase-college-data%2Froute.js&appDir=%2FUsers%2Fakshaykumar%2FDesktop%2Fcomparison%20page%2Fapp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=%2FUsers%2Fakshaykumar%2FDesktop%2Fcomparison%20page&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();