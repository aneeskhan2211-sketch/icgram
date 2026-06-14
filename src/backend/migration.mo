import Map "mo:core/Map";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  type UserRole = {
    #admin;
    #user;
    #guest;
  };

  type SocialLinks = {
    youtube : ?Text;
    facebook : ?Text;
    x : ?Text;
    linkedin : ?Text;
    telegram : ?Text;
  };

  // UserProfile BEFORE the socialLinks field was introduced —
  // matches what's currently persisted in the deployed canister.
  type OldUserProfile = {
    username : Text;
    displayName : Text;
    bio : Text;
    profilePicture : ?Storage.ExternalBlob;
    followers : [Principal];
    following : [Principal];
  };

  // UserProfile AFTER the socialLinks field was introduced —
  // matches the new UserProfile type in main.mo.
  type NewUserProfile = {
    username : Text;
    displayName : Text;
    bio : Text;
    profilePicture : ?Storage.ExternalBlob;
    followers : [Principal];
    following : [Principal];
    socialLinks : ?SocialLinks;
  };

  // Post already migrated to include commentCount in a prior migration.
  type Post = {
    id : Text;
    author : Principal;
    image : Storage.ExternalBlob;
    caption : Text;
    timestamp : Int;
    likes : [Principal];
    commentCount : ?Nat;
  };

  type Comment = {
    id : Text;
    postId : Text;
    author : Principal;
    text : Text;
    timestamp : Int;
    likes : [Principal];
  };

  type Activity = {
    id : Text;
    activityActor : Principal;
    activityType : { #like; #comment };
    postId : Text;
    commentId : ?Text;
    postOwner : Principal;
    timestamp : Int;
  };

  type AccessControlState = {
    var adminAssigned : Bool;
    userRoles : Map.Map<Principal, UserRole>;
  };

  type OldActor = {
    var userProfiles : Map.Map<Principal, OldUserProfile>;
    var posts : Map.Map<Text, Post>;
    var comments : Map.Map<Text, Comment>;
    var activities : Map.Map<Text, Activity>;
    accessControlState : AccessControlState;
  };

  type NewActor = {
    var userProfiles : Map.Map<Principal, NewUserProfile>;
    var posts : Map.Map<Text, Post>;
    var comments : Map.Map<Text, Comment>;
    var activities : Map.Map<Text, Activity>;
    accessControlState : AccessControlState;
  };

  public func run(old : OldActor) : NewActor {
    // Copy each old profile into a new profile with socialLinks = null.
    // Frontend treats null as "no links set yet".
    let userProfiles = Map.empty<Principal, NewUserProfile>();
    for ((principal, p) in old.userProfiles.entries()) {
      userProfiles.add(
        principal,
        {
          username = p.username;
          displayName = p.displayName;
          bio = p.bio;
          profilePicture = p.profilePicture;
          followers = p.followers;
          following = p.following;
          socialLinks = null;
        },
      );
    };

    {
      var userProfiles;
      var posts = old.posts;
      var comments = old.comments;
      var activities = old.activities;
      accessControlState = old.accessControlState;
    };
  };
};
