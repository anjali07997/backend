"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// export const Permissions = {
//   DASHBOARD: "dashboard-management",
//   CATEGORY: "category-management",
//   RESTAURANT: "restaurant-manager",
//   CUSTOMER: "customer-manager",
//   CLASS: "Class-management",
//   ORDER: "order-manager",
//   DRIVER: "driver-manager",
//   CMS: "cms-manager",
//   DELIVERY_HISTORY: "delivery-manager",
//   RATING_AND_REVIEWS: "rating-manager",
//   REPORTS: "report-manager",
//   FINANCE: "finance-manager",
//   COLLECTION: "collector-manager",
//   LOCATION: "service-location-manager",
//   DISCOUNT: "discount-manager",
//   SUBADMIN: "sub-admin-manager",
//   EMAIL: "email-template-manager",
//   DELIVERYCHARGE: "delivery-charge-manager",
//   COMPANY:"company-manager",
//   ADVERTISE:"advertise-manager",
//   PLAN:'subscription-plan'
// };
const checkPermission = (requiredPermissions, permissionType) => {
    return (req, res, next) => {
        const permission = requiredPermissions;
        const userPermissions = req.user.permission;
        if (req.user.type == "admin") {
            next();
        }
        else if (userPermissions.length) {
            const hasPermission = userPermissions.some((perm) => perm.name === permission && perm[permissionType]);
            if (!hasPermission) {
                return res.status(403).json({ message: "Permission denied" });
            }
            // req.filter = {
            //   city_id: {
            //     $in: req.user.city_ids.map((id) => new mongoose.Types.ObjectId(id)),
            //   },
            // }; 
            // req.filter1 = {
            //   city_id: {
            //     $in: req.user.city_ids
            //   },
            // };
            next();
        }
        else {
            return res.status(403).json({ message: "Permission denied" });
        }
    };
};
exports.default = checkPermission;
