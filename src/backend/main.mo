import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Set "mo:core/Set";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Order "mo:core/Order";

actor {
  // Access control state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  public type MenuItem = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat; // in INR
    category : Text;
    isVeg : Bool;
    isAvailable : Bool;
  };

  public type UserProfile = {
    name : Text;
  };

  // Persistent state
  let menu = Map.empty<Nat, MenuItem>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Mutable category sets for persistent categories
  var persistentCategories = Set.empty<Text>();
  var seedCategories = Set.empty<Text>();

  var nextMenuItemId : Nat = 1;

  // Seed menu items
  let initialMenuItems : [(Nat, MenuItem)] = [
    (1, {
      id = 1;
      name = "Paneer Butter Masala";
      description = "Creamy tomato-based curry with cottage cheese cubes";
      price = 250;
      category = "North Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (2, {
      id = 2;
      name = "Chicken Biryani";
      description = "Aromatic rice with marinated chicken and spices";
      price = 300;
      category = "North Indian";
      isVeg = false;
      isAvailable = true;
    }),
    (3, {
      id = 3;
      name = "Rajma Chawal";
      description = "Kidney beans curry served with rice";
      price = 180;
      category = "North Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (4, {
      id = 4;
      name = "Dosa";
      description = "Crispy rice crepe served with chutney and sambar";
      price = 120;
      category = "South Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (5, {
      id = 5;
      name = "Idli Sambhar";
      description = "Steamed rice cakes with lentil soup";
      price = 100;
      category = "South Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (6, {
      id = 6;
      name = "Chole Bhature";
      description = "Spicy chickpeas with fried bread";
      price = 150;
      category = "North Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (7, {
      id = 7;
      name = "Vada Pav";
      description = "Potato fritters in a bun with chutneys";
      price = 60;
      category = "Snacks";
      isVeg = true;
      isAvailable = true;
    }),
    (8, {
      id = 8;
      name = "Samosa";
      description = "Crispy pastry filled with spiced potatoes and peas";
      price = 30;
      category = "Snacks";
      isVeg = true;
      isAvailable = true;
    }),
    (9, {
      id = 9;
      name = "Pav Bhaji";
      description = "Mixed vegetable curry with buttered bread";
      price = 120;
      category = "Snacks";
      isVeg = true;
      isAvailable = true;
    }),
    (10, {
      id = 10;
      name = "Chilli Chicken";
      description = "Spicy Indo-Chinese chicken dish";
      price = 220;
      category = "Chinese";
      isVeg = false;
      isAvailable = true;
    }),
    (11, {
      id = 11;
      name = "Hakka Noodles";
      description = "Stir-fried noodles with vegetables";
      price = 150;
      category = "Chinese";
      isVeg = true;
      isAvailable = true;
    }),
    (12, {
      id = 12;
      name = "Spring Rolls";
      description = "Crispy rolls filled with vegetables";
      price = 100;
      category = "Chinese";
      isVeg = true;
      isAvailable = true;
    }),
    (13, {
      id = 13;
      name = "Cold Coffee";
      description = "Chilled coffee with ice cream";
      price = 90;
      category = "Beverages";
      isVeg = true;
      isAvailable = true;
    }),
    (14, {
      id = 14;
      name = "Lassi";
      description = "Refreshing yogurt-based drink";
      price = 60;
      category = "Beverages";
      isVeg = true;
      isAvailable = true;
    }),
    (15, {
      id = 15;
      name = "Mango Shake";
      description = "Sweet mango milkshake";
      price = 80;
      category = "Beverages";
      isVeg = true;
      isAvailable = true;
    }),
    (16, {
      id = 16;
      name = "Gulab Jamun";
      description = "Soft milk-based balls in sugar syrup";
      price = 70;
      category = "Desserts";
      isVeg = true;
      isAvailable = true;
    }),
    (17, {
      id = 17;
      name = "Rasgulla";
      description = "Spongy cottage cheese balls in syrup";
      price = 60;
      category = "Desserts";
      isVeg = true;
      isAvailable = true;
    }),
    (18, {
      id = 18;
      name = "Ice Cream Sundae";
      description = "Ice cream with toppings and sauce";
      price = 110;
      category = "Desserts";
      isVeg = true;
      isAvailable = true;
    }),
    (19, {
      id = 19;
      name = "Momos";
      description = "Steamed dumplings with vegetable or chicken filling";
      price = 120;
      category = "Chinese";
      isVeg = true;
      isAvailable = true;
    }),
    (20, {
      id = 20;
      name = "Butter Chicken";
      description = "Creamy tomato-based curry with tandoori chicken";
      price = 320;
      category = "North Indian";
      isVeg = false;
      isAvailable = true;
    }),
    (21, {
      id = 21;
      name = "Dal Makhani";
      description = "Black lentil curry with butter and cream";
      price = 200;
      category = "North Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (22, {
      id = 22;
      name = "Rava Dosa";
      description = "Crispy semolina-based dosa";
      price = 130;
      category = "South Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (23, {
      id = 23;
      name = "Masala Dosa";
      description = "Dosa filled with spiced potato mixture";
      price = 140;
      category = "South Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (24, {
      id = 24;
      name = "Paneer Tikka";
      description = "Marinated cottage cheese cubes grilled in a tandoor";
      price = 220;
      category = "North Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (25, {
      id = 25;
      name = "Chole Kulche";
      description = "Chickpea curry with soft bread";
      price = 120;
      category = "North Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (26, {
      id = 26;
      name = "Poori Bhaji";
      description = "Fried wheat bread with spicy potato curry";
      price = 110;
      category = "North Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (27, {
      id = 27;
      name = "Medu Vada";
      description = "Savory fried doughnuts made from lentil batter";
      price = 90;
      category = "South Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (28, {
      id = 28;
      name = "Vegetable Biryani";
      description = "Aromatic rice with mixed vegetables and spices";
      price = 180;
      category = "North Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (29, {
      id = 29;
      name = "Schezwan Fried Rice";
      description = "Spicy fried rice with schezwan sauce";
      price = 160;
      category = "Chinese";
      isVeg = true;
      isAvailable = true;
    }),
    (30, {
      id = 30;
      name = "Manchurian";
      description = "Vegetable or chicken balls in spicy gravy";
      price = 180;
      category = "Chinese";
      isVeg = true;
      isAvailable = true;
    }),
    (31, {
      id = 31;
      name = "Paratha";
      description = "Stuffed or plain Indian flatbread";
      price = 60;
      category = "North Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (32, {
      id = 32;
      name = "Dahi Bhalla";
      description = "Lentil dumplings in yogurt, topped with chutneys and spices";
      price = 90;
      category = "Snacks";
      isVeg = true;
      isAvailable = true;
    }),
    (33, {
      id = 33;
      name = "Aloo Tikki Chaat";
      description = "Spiced potato patties served with chutneys and yogurt";
      price = 80;
      category = "Snacks";
      isVeg = true;
      isAvailable = true;
    }),
    (34, {
      id = 34;
      name = "Pani Puri";
      description = "Crispy hollow puris filled with spicy flavored water";
      price = 50;
      category = "Snacks";
      isVeg = true;
      isAvailable = true;
    }),
    (35, {
      id = 35;
      name = "Fresh Juice";
      description = "Variety of fresh fruit juices";
      price = 80;
      category = "Beverages";
      isVeg = true;
      isAvailable = true;
    }),
    (36, {
      id = 36;
      name = "Masala Chai";
      description = "Traditional Indian spiced tea";
      price = 30;
      category = "Beverages";
      isVeg = true;
      isAvailable = true;
    }),
    (37, {
      id = 37;
      name = "Thali";
      description = "Traditional Indian meal with multiple dishes";
      price = 350;
      category = "North Indian";
      isVeg = true;
      isAvailable = true;
    }),
    (38, {
      id = 38;
      name = "Fish Curry";
      description = "Spicy fish curry with rice";
      price = 400;
      category = "North Indian";
      isVeg = false;
      isAvailable = true;
    }),
    (39, {
      id = 39;
      name = "Pizza";
      description = "Variety of pizzas with different toppings";
      price = 300;
      category = "Fast food";
      isVeg = true;
      isAvailable = true;
    }),
    (40, {
      id = 40;
      name = "Burger";
      description = "Variety of burgers with different fillings";
      price = 200;
      category = "Fast food";
      isVeg = true;
      isAvailable = true;
    }),
  ];

  system func preupgrade() {
    // Add persistent categories before upgrade
    addPersistentCategories();
  };

  system func postupgrade() {
    // Re-initialize seed categories after upgrade
    initializeSeedCategories();
  };

  func getItemByIdInternal(id : Nat) : ?MenuItem {
    menu.get(id);
  };

  // Get menu by category function
  func getMenuByCategoryInternal(category : Text) : [MenuItem] {
    let filtered = menu.values().toArray().filter(
      func(item) {
        Text.equal(item.category, category);
      }
    );
    filtered.sort(MenuItem.compareByPrice);
  };

  // User Profile Functions (Required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Menu Item Functions
  public query func getAllCategories() : async [Text] {
    // Create menu categories set
    let menuCategoriesSet = Set.empty<Text>();

    for (item in menu.values()) {
      menuCategoriesSet.add(item.category);
    };

    // Merge all three sets into one temporary set
    let tempCategories = persistentCategories;
    let tempCategories2 = tempCategories.union(menuCategoriesSet);
    let tempCategories3 = tempCategories2.union(seedCategories);

    tempCategories3.toArray().sort();
  };

  // Get menu items by availability
  public query func getMenuByAvailability(isAvailable : Bool) : async [MenuItem] {
    let filtered = menu.values().toArray().filter(
      func(item) {
        item.isAvailable == isAvailable;
      }
    );
    filtered.sort();
  };

  // Get menu items by name containing search term
  public query func getMenuByName(searchTerm : Text) : async [MenuItem] {
    let searchLower = searchTerm.trim(#char ' ').trim(#char ' ').toLower();
    let filtered = menu.values().toArray().filter(
      func(item) {
        let nameLower = item.name.trim(#char ' ').trim(#char ' ').toLower();
        nameLower.contains(#text searchLower);
      }
    );
    filtered.sort(MenuItem.compareByName);
  };

  // Get menu items by price range
  public query func getMenuByPriceRange(minPrice : Nat, maxPrice : Nat) : async [MenuItem] {
    let filtered = menu.values().toArray().filter(
      func(item) {
        item.price >= minPrice and item.price <= maxPrice;
      }
    );
    filtered.sort();
  };

  // Get menu items by veg/non-veg
  public query func getMenuByVeg(isVeg : Bool) : async [MenuItem] {
    let filtered = menu.values().toArray().filter(
      func(item) {
        item.isVeg == isVeg;
      }
    );
    filtered.sort();
  };

  // Add persistent categories (should only be called by admin)
  func addPersistentCategories() {
    persistentCategories.add("North Indian");
    persistentCategories.add("South Indian");
    persistentCategories.add("Chinese");
    persistentCategories.add("Fast food");
    persistentCategories.add("Snacks");
    persistentCategories.add("Beverages");
    persistentCategories.add("Desserts");
  };

  // Initialize seed categories
  func initializeSeedCategories() {
    seedCategories.clear();
    seedCategories.add("North Indian");
    seedCategories.add("South Indian");
    seedCategories.add("Chinese");
    seedCategories.add("Fast food");
    seedCategories.add("Snacks");
    seedCategories.add("Beverages");
    seedCategories.add("Desserts");
  };

  // Check if category is persistent or seed
  func isPersistentCategory(category : Text) : Bool {
    persistentCategories.contains(category) or seedCategories.contains(category);
  };

  // Add menu item function (Admin only)
  public shared ({ caller }) func addMenuItem(item : MenuItem) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add menu items");
    };

    if (isPersistentCategory(item.category)) {
      Runtime.trap("Cannot add persistent category item " # item.category # "!");
    };

    let newId = nextMenuItemId;
    let newItem = {
      item with id = newId;
    };

    menu.add(newId, newItem);
    nextMenuItemId += 1;
    newId;
  };

  // Delete menu item function (Admin only)
  public shared ({ caller }) func deleteMenuItem(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete menu items");
    };

    switch (getItemByIdInternal(id)) {
      case (null) {
        Runtime.trap("Menu item not found!");
      };
      case (?item) {
        if (isPersistentCategory(item.category)) {
          Runtime.trap("Cannot delete persistent category menu item!");
        };
        menu.remove(id);
      };
    };
  };

  // Update menu item function (Admin only)
  public shared ({ caller }) func updateMenuItem(id : Nat, updatedItem : MenuItem) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update menu items");
    };

    switch (getItemByIdInternal(id)) {
      case (null) {
        Runtime.trap("Menu item not found!");
      };
      case (?item) {
        if (isPersistentCategory(item.category)) {
          Runtime.trap("Cannot update persistent category menu item!");
        };

        let newItem = {
          updatedItem with id;
        };

        menu.add(id, newItem);
      };
    };
  };

  // Get menu item by id (Public read)
  public query func getMenuItemById(id : Nat) : async ?MenuItem {
    getItemByIdInternal(id);
  };

  // Get all menu items (Public read)
  public query func getAllMenuItems() : async [MenuItem] {
    menu.values().toArray().sort();
  };

  // Get menu items by category (Public read)
  public query func getMenuItemsByCategory(category : Text) : async [MenuItem] {
    getMenuByCategoryInternal(category);
  };

  // Get menu items by price (low to high) (Public read)
  public query func getMenuItemsByPriceLowToHigh() : async [MenuItem] {
    menu.values().toArray().sort(MenuItem.compareByPrice);
  };

  // Get menu items by price (high to low) (Public read)
  public query func getMenuItemsByPriceHighToLow() : async [MenuItem] {
    menu.values().toArray().sort(MenuItem.compareByPriceDesc);
  };

  module MenuItem {
    public func compare(a : MenuItem, b : MenuItem) : Order.Order {
      switch (Nat.compare(a.id, b.id)) {
        case (#equal) { Text.compare(a.name, b.name) };
        case (order) { order };
      };
    };

    public func compareByPrice(a : MenuItem, b : MenuItem) : Order.Order {
      Nat.compare(a.price, b.price);
    };

    public func compareByPriceDesc(a : MenuItem, b : MenuItem) : Order.Order {
      Nat.compare(b.price, a.price);
    };

    public func compareByName(a : MenuItem, b : MenuItem) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };
};
