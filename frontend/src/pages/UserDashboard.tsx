import { DashboardLayout } from '../components/DashboardLayout'
import { DashboardPlaceholder } from '../components/DashboardPlaceholder'

const PLACEHOLDER_DATA = {
  upcomingTherapy: {
    id: 1,
    therapy: 'Acupuncture',
    doctor: 'Dr. Smith',
    date: 'Fri, April 26, 2024',
    time: '10:00 AM',
    status: 'Confirmed',
  },
  wellnessPoints: 120,
  recommendedTherapists: [
    {
      id: 1,
      name: 'Dr. Emily Johnson',
      specialty: 'Ayurveda',
      rating: 4.9,
      image:
        'https://images.pexels.com/photos/3738341/pexels-photo-3738341.jpeg?auto=compress&cs=tinysrgb&w=200',
      availability: 'Fri, April 26 · 10:00 AM',
    },
    {
      id: 2,
      name: 'Dr. John Smith',
      specialty: 'Acupuncture',
      rating: 4.8,
      image:
        'https://images.pexels.com/photos/3738413/pexels-photo-3738413.jpeg?auto=compress&cs=tinysrgb&w=200',
      availability: 'Sun, April 28 · 2:00 PM',
    },
  ],
  latestOrders: [
    {
      id: 1,
      item: 'Essential Oils',
      price: '$25',
      status: 'Delivered',
    },
  ],
  communityQA: [
    {
      id: 1,
      question: 'What are the benefits of acupuncture?',
    },
    {
      id: 2,
      question: 'Tips for better sleep?',
    },
  ],
}

export function UserDashboard() {
  return (
    <DashboardLayout
      sidebarItems={[
        { label: 'Dashboard', active: true },
        { label: 'Book Therapy', to: '#' },
        { label: 'Product Store', to: '#' },
        { label: 'My Orders', to: '#' },
        { label: 'My Sessions', to: '#' },
        { label: 'Reviews', to: '#' },
        { label: 'Community Q&A', to: '#' },
        { label: 'AI Recommendations', to: '#' },
      ]}
    >
      <div className="grid gap-5 lg:grid-cols-[2fr,1.2fr]">
        <section className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-4 shadow-soft-card">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-600">
                Upcoming Therapy
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {PLACEHOLDER_DATA.upcomingTherapy.therapy} with {PLACEHOLDER_DATA.upcomingTherapy.doctor}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {PLACEHOLDER_DATA.upcomingTherapy.date} · {PLACEHOLDER_DATA.upcomingTherapy.time}
              </p>
              <button className="mt-3 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-brand-800">
                {PLACEHOLDER_DATA.upcomingTherapy.status}
              </button>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-emerald-50 p-4 shadow-soft-card">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-700">
                Wellness Points
              </p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">
                {PLACEHOLDER_DATA.wellnessPoints}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Earned from your recent wellness activities.
              </p>
              <button className="mt-3 rounded-full border border-amber-500/60 px-3 py-1 text-[11px] font-semibold text-amber-800">
                View details
              </button>
            </div>
          </div>

          <section>
            <h2 className="text-sm font-semibold text-slate-900">Book a Therapy Session</h2>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {PLACEHOLDER_DATA.recommendedTherapists.map((therapist) => (
                <article
                  key={therapist.id}
                  className="flex gap-3 rounded-2xl bg-white p-4 shadow-soft-card"
                >
                  <div
                    className="h-16 w-16 flex-shrink-0 rounded-xl bg-cover bg-center"
                    style={{ backgroundImage: `url('${therapist.image}')` }}
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{therapist.name}</p>
                      <p className="text-xs text-slate-500">
                        {therapist.specialty} · {therapist.rating} ★
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-600">
                      <span>{therapist.availability}</span>
                      <button className="rounded-full bg-brand-600 px-3 py-1 text-[11px] font-semibold text-white">
                        Book now
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* New Placeholder Section */}
          <section>
            <h2 className="mb-3 text-sm font-semibold text-slate-900">Health Metrics</h2>
            <DashboardPlaceholder
              title="Health Metrics Coming Soon"
              description="Track your vitals and progress here."
              action={{ label: 'Learn More', onClick: () => alert('Feature coming soon!') }}
            />
          </section>
        </section>

        <aside className="space-y-4">
          <section className="rounded-2xl bg-white p-4 shadow-soft-card">
            <h2 className="text-sm font-semibold text-slate-900">Latest Orders</h2>
            <div className="mt-3 space-y-3 text-xs">
              {PLACEHOLDER_DATA.latestOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-800">{order.item}</p>
                    <p className="text-slate-500">
                      {order.price} · {order.status}
                    </p>
                  </div>
                  <button className="rounded-full border border-emerald-200 px-3 py-1 text-[11px] font-semibold text-brand-700">
                    View details
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-4 shadow-soft-card">
            <h2 className="text-sm font-semibold text-slate-900">Community Q&amp;A</h2>
            <div className="mt-3 space-y-3 text-xs text-slate-700">
              {PLACEHOLDER_DATA.communityQA.map((qa) => (
                <div key={qa.id}>
                  <p>{qa.question}</p>
                  <button className="mt-2 rounded-full border border-brand-500/50 px-3 py-1 text-[11px] font-semibold text-brand-700">
                    View answers
                  </button>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </DashboardLayout>
  )
}

