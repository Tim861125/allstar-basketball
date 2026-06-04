export interface Venue {
  id: number
  name: string
  address: string
  district: string
  transport: string
  mapEmbed: string
  facilities: string
  photo: string
}

export interface AppEvent {
  id: number
  title: string
  date: string
  startTime: string
  endTime: string
  venueId: number
  capacity: number
  level: string
  fee: number
  status: string
  notes: string
  venue: Venue | null
  filled: number
  spotsLeft: number
  isFull: boolean
}

export interface GalleryPhoto {
  id: number
  url: string
  caption: string
  takenAt: string
}

export interface Faq {
  id: number
  question: string
  answer: string
  sortOrder: number
}

export interface Stats {
  monthly: { month: string; attendance: number }[]
  summary: {
    totalEvents: number
    totalAttendance: number
    activeMembers: number
    totalRegistrations: number
  }
}
