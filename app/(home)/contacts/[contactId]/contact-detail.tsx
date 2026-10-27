import { ArrowLeft, CalendarDays, Mail, Phone, School } from "lucide-react";
import Link from "next/link";

import { PageHeading } from "@/components/common";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { DateFormat, PATHS } from "@/lib/constants";
import { ContactDetailTab } from "@/lib/constants/contact";
import { ApiContact } from "@/lib/schemas/auth/contact";
import { ApiContactAddress } from "@/lib/schemas/auth/contact-address";
import { ApiContactCertification } from "@/lib/schemas/auth/contact-certification";
import { ApiContactEducation } from "@/lib/schemas/auth/contact-education";
import { ApiContactEmploymentHistory } from "@/lib/schemas/auth/contact-employment-history";
import { ApiContactLanguage } from "@/lib/schemas/auth/contact-language";
import { ApiContactReference } from "@/lib/schemas/auth/contact-reference";
import { getFullName, getInitials, safeDateFormat } from "@/lib/utils";
import {
  ContactAddressLanguageTab,
  ContactEducationTab,
  ContactExperienceTab,
  ContactInfoTab,
  ContactOverviewTab,
} from "./contact-detail-sections";

interface ContactDetailProps {
  contact: ApiContact;
  educations: ApiContactEducation[];
  certifications: ApiContactCertification[];
  employmentHistories: ApiContactEmploymentHistory[];
  references: ApiContactReference[];
  addresses: ApiContactAddress[];
  languages: ApiContactLanguage[];
}

export function ContactDetail({
  contact,
  educations,
  certifications,
  employmentHistories,
  references,
  addresses,
  languages,
}: ContactDetailProps) {
  const fullName = getFullName(contact.firstName, contact.lastName);

  const primaryEmail = contact.emails.find((email) => email.verifiedAt)?.email;
  const primaryMobile = contact.mobiles.find(
    (mobile) => mobile.verifiedAt,
  )?.mobile;

  const tabs = [
    { value: ContactDetailTab.OVERVIEW, label: "Overview" },
    {
      value: ContactDetailTab.CONTACT_INFO,
      label: "Contact Info",
      count: contact.emails.length + contact.mobiles.length,
    },
    {
      value: ContactDetailTab.EDUCATION,
      label: "Education",
      count: educations.length + certifications.length,
    },
    {
      value: ContactDetailTab.EXPERIENCE,
      label: "Experience",
      count: employmentHistories.length + references.length,
    },
    {
      value: ContactDetailTab.ADDRESS_LANGUAGES,
      label: "Address & Languages",
      count: addresses.length + languages.length,
    },
  ];

  return (
    <div className="space-y-4">
      <Button
        variant="ghost"
        className="px-0 text-muted-foreground hover:bg-transparent"
        asChild
      >
        <Link href={PATHS.CONTACT.CONTACT_LIST}>
          <ArrowLeft className="size-4" />
          Back to Contacts
        </Link>
      </Button>

      <Card>
        <CardContent className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Avatar className="size-20">
            {contact.profileUrl && (
              <AvatarImage src={contact.profileUrl} alt={fullName} />
            )}
            <AvatarFallback className="text-xl">
              {getInitials(contact.firstName, contact.lastName)}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <PageHeading>{fullName}</PageHeading>
              <Badge
                variant={contact.deactivatedAt ? "destructive" : "success"}
              >
                {contact.deactivatedAt ? "Inactive" : "Active"}
              </Badge>
              {contact.role && (
                <Badge variant="outline">{contact.role.name}</Badge>
              )}
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {contact.school && (
                <li className="inline-flex items-center gap-2">
                  <School className="size-4" />
                  {contact.school.name}
                </li>
              )}
              {primaryEmail && (
                <li className="inline-flex items-center gap-2">
                  <Mail className="size-4" />
                  {primaryEmail}
                </li>
              )}
              {primaryMobile && (
                <li className="inline-flex items-center gap-2">
                  <Phone className="size-4" />
                  {primaryMobile}
                </li>
              )}
              <li className="inline-flex items-center gap-2">
                <CalendarDays className="size-4" />
                Joined {safeDateFormat(contact.createdAt, DateFormat.LONG_DATE)}
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue={ContactDetailTab.OVERVIEW}>
        <TabsList>
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
              {tab.count !== undefined && (
                <Badge variant="secondary">{tab.count}</Badge>
              )}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={ContactDetailTab.OVERVIEW}>
          <ContactOverviewTab contact={contact} />
        </TabsContent>
        <TabsContent value={ContactDetailTab.CONTACT_INFO}>
          <ContactInfoTab contact={contact} />
        </TabsContent>
        <TabsContent value={ContactDetailTab.EDUCATION}>
          <ContactEducationTab
            educations={educations}
            certifications={certifications}
          />
        </TabsContent>
        <TabsContent value={ContactDetailTab.EXPERIENCE}>
          <ContactExperienceTab
            employmentHistories={employmentHistories}
            references={references}
          />
        </TabsContent>
        <TabsContent value={ContactDetailTab.ADDRESS_LANGUAGES}>
          <ContactAddressLanguageTab
            addresses={addresses}
            languages={languages}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
