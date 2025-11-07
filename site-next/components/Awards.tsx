const activities = [
  {
    role: "Co-Community Service Chair",
    organization: "Ismaili Muslim Student Association",
    dates: "September 2024 - Present",
    description:
      "Coordinated events with local companies/organizations attracting 300+ attendees for networking experiences, service events and social events for 80+ IMSA members.",
  },
  {
    role: "Member",
    organization: "Aggie Data Science Club",
    dates: "August 2024 - Present",
    description:
      "Collaborated with a group of 10 people to create a project aimed at increasing student-management connectiveness at Texas A&M by utilizing social media and creating trends based off surveys of students online.",
  },
];

export default function Awards() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-5 max-w-6xl">
        <h2 className="text-3xl font-semibold mb-8 text-center">Activities</h2>
        <div className="space-y-6">
          {activities.map((activity, idx) => (
            <div
              key={idx}
              className="bg-surface border border-border rounded-xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              <div className="flex justify-between items-start flex-wrap gap-2 mb-4">
                <div>
                  <div className="font-semibold text-text text-lg">{activity.role}</div>
                  <div className="text-accent font-medium mt-1">{activity.organization}</div>
                </div>
                <div className="text-sm text-text-secondary bg-surface-tertiary px-3 py-1 rounded-full">{activity.dates}</div>
              </div>
              <p className="text-base leading-relaxed text-text-secondary">{activity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

