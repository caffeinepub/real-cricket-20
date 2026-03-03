import Time "mo:core/Time";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Authorization "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Types
  type MatchType = {
    #quickMatch;
    #tournament;
    #challenge;
  };

  type LeaderboardEntry = {
    username : Text;
    score : Nat;
    matchType : MatchType;
    timestamp : Time.Time;
  };

  type Team = {
    name : Text;
    countryCode : Text;
    battingRating : Nat;
    bowlingRating : Nat;
    fieldingRating : Nat;
  };

  public type UserProfile = {
    name : Text;
  };

  // Authorization
  let accessControlState = Authorization.initState();
  include MixinAuthorization(accessControlState);

  // State
  let userProfiles = Map.empty<Principal, UserProfile>();
  let leaderboardEntries = Map.empty<Text, LeaderboardEntry>();

  let teams : [Team] = [
    {
      name = "India";
      countryCode = "IN";
      battingRating = 90;
      bowlingRating = 85;
      fieldingRating = 80;
    },
    {
      name = "Australia";
      countryCode = "AU";
      battingRating = 88;
      bowlingRating = 86;
      fieldingRating = 85;
    },
    {
      name = "England";
      countryCode = "ENG";
      battingRating = 85;
      bowlingRating = 82;
      fieldingRating = 80;
    },
    {
      name = "Pakistan";
      countryCode = "PK";
      battingRating = 82;
      bowlingRating = 88;
      fieldingRating = 78;
    },
    {
      name = "South Africa";
      countryCode = "SA";
      battingRating = 84;
      bowlingRating = 83;
      fieldingRating = 82;
    },
    {
      name = "New Zealand";
      countryCode = "NZ";
      battingRating = 83;
      bowlingRating = 80;
      fieldingRating = 80;
    },
    {
      name = "West Indies";
      countryCode = "WI";
      battingRating = 80;
      bowlingRating = 78;
      fieldingRating = 77;
    },
    {
      name = "Sri Lanka";
      countryCode = "SL";
      battingRating = 78;
      bowlingRating = 79;
      fieldingRating = 75;
    },
  ];

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (Authorization.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not Authorization.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (Authorization.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Leaderboard Functions
  public shared ({ caller }) func submitScore(username : Text, score : Nat, matchType : MatchType) : async () {
    if (not (Authorization.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit scores");
    };
    let entry : LeaderboardEntry = {
      username;
      score;
      matchType;
      timestamp = Time.now();
    };
    leaderboardEntries.add(username.concat(score.toText()).concat(Int.toText(Time.now())), entry);
  };

  public query ({ caller }) func getTopLeaderboardEntries() : async [LeaderboardEntry] {
    // Public access - no authorization check needed (guests can view leaderboard)
    let entries = leaderboardEntries.values().toArray();
    let sortedEntries = entries.sort(
      func(a : LeaderboardEntry, b : LeaderboardEntry) : Order.Order {
        Nat.compare(b.score, a.score);
      },
    );
    let limit = if (sortedEntries.size() < 20) { sortedEntries.size() } else { 20 };
    Array.tabulate<LeaderboardEntry>(limit, func(i : Nat) : LeaderboardEntry { sortedEntries[i] });
  };

  // Teams Functions
  public query ({ caller }) func getTeams() : async [Team] {
    // Public access - no authorization check needed (guests can view teams)
    teams;
  };
};
