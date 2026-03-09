import List "mo:core/List";

actor {
  type Submission = {
    name : Text;
    email : Text;
    message : Text;
  };

  let submissions = List.empty<Submission>();

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async () {
    let submission : Submission = {
      name;
      email;
      message;
    };
    submissions.add(submission);
  };

  public query ({ caller }) func getSubmissions() : async [Submission] {
    submissions.toArray();
  };
};
