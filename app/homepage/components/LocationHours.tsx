"use client";

import { useState, useEffect } from "react";
import Icon from "@/src/components/ui/AppIcon";

interface HoursDay {
  day: string;
  hours: string;
  isToday: boolean;
}

export default function LocationHours() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const currentDay = isHydrated ? new Date().getDay() : 0;

  const hoursSchedule: HoursDay[] = [
    { day: "Monday", hours: "8:00 AM - 10:00 PM", isToday: currentDay === 1 },
    { day: "Tuesday", hours: "8:00 AM - 10:00 PM", isToday: currentDay === 2 },
    {
      day: "Wednesday",
      hours: "8:00 AM - 10:00 PM",
      isToday: currentDay === 3,
    },
    { day: "Thursday", hours: "8:00 AM - 10:00 PM", isToday: currentDay === 4 },
    { day: "Friday", hours: "8:00 AM - 11:00 PM", isToday: currentDay === 5 },
    { day: "Saturday", hours: "9:00 AM - 11:00 PM", isToday: currentDay === 6 },
    { day: "Sunday", hours: "9:00 AM - 9:00 PM", isToday: currentDay === 0 },
  ];

  if (!isHydrated) {
    return (
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-96 bg-card animate-pulse rounded-lg" />
        </div>
      </section>
    );
  }

  return (
    <section
      className="py-16 md:py-24 bg-muted"
      aria-labelledby="location-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-trust/10 text-trust rounded-full text-sm font-cta font-semibold mb-4">
            Visit Us
          </span>
          <h2
            id="location-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-foreground mb-4"
          >
            Location & Hours
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <div className="bg-card rounded-lg shadow-warm overflow-hidden h-96">
            <iframe
              width="100%"
              height="100%"
              loading="lazy"
              title="ShilanuiCafe Location"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=40.7580,-73.9855&z=14&output=embed"
              className="border-0"
            />
          </div>

          {/* Info */}
          <div className="bg-card rounded-lg shadow-warm p-8">
            {/* Address */}
            <div className="mb-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="MapPinIcon" size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-headline font-semibold text-foreground text-xl mb-2">
                    Address
                  </h3>
                  <p className="text-muted-foreground font-body">
                    123 Culinary Street
                    <br />
                    New York, NY 10001
                    <br />
                    United States
                  </p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="mb-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="PhoneIcon" size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-headline font-semibold text-foreground text-xl mb-2">
                    Contact
                  </h3>
                  <p className="text-muted-foreground font-body">
                    Phone: (555) 123-4567
                    <br />
                    Email: hello@shilanuicafe.com
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="ClockIcon" size={24} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-headline font-semibold text-foreground text-xl mb-4">
                    Hours
                  </h3>
                  <div className="space-y-2">
                    {hoursSchedule.map((schedule) => (
                      <div
                        key={schedule.day}
                        className={`flex justify-between py-2 px-3 rounded ${
                          schedule.isToday ? "bg-primary/10 font-semibold" : ""
                        }`}
                      >
                        <span className="text-foreground font-body">
                          {schedule.day}
                        </span>
                        <span className="text-muted-foreground font-body">
                          {schedule.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Parking Info */}
            <div className="mt-8 p-4 bg-muted rounded-md">
              <div className="flex items-start gap-3">
                <Icon
                  name="InformationCircleIcon"
                  size={20}
                  className="text-primary flex-shrink-0 mt-0.5"
                />
                <p className="text-sm text-muted-foreground font-body">
                  Free parking available in the rear lot. Street parking also
                  available with metered spots.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground font-body">
              &copy; {new Date().getFullYear()} ShilanuiRestaurant1. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-smooth"
              >
                <Icon name="MapPinIcon" size={20} />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-smooth"
              >
                <Icon name="PhoneIcon" size={20} />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-smooth"
              >
                <Icon name="EnvelopeIcon" size={20} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
