import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { ReactNode } from "react";

import { DetailField } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { DateFormat } from "@/lib/constants";
import {
  EMAIL_TYPE_OPTIONS,
  GENDER_OPTIONS,
  MOBILE_TYPE_OPTIONS,
} from "@/lib/constants/contact";
import { ApiContact } from "@/lib/schemas/auth/contact";
import { ApiContactAddress } from "@/lib/schemas/auth/contact-address";
import { ApiContactCertification } from "@/lib/schemas/auth/contact-certification";
import { ApiContactEducation } from "@/lib/schemas/auth/contact-education";
import { ApiContactEmploymentHistory } from "@/lib/schemas/auth/contact-employment-history";
import { ApiContactLanguage } from "@/lib/schemas/auth/contact-language";
import { ApiContactReference } from "@/lib/schemas/auth/contact-reference";
import {
  getFullName,
  getOptionLabel,
  isPastDate,
  joinNonEmpty,
  safeDateFormat,
} from "@/lib/utils";

interface DetailSectionProps {
  title: string;
  count?: number;
  emptyText?: string;
  children: ReactNode;
}

interface DetailItemProps {
  title: ReactNode;
  subtitle?: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
}

interface ExternalTextLinkProps {
  href: string;
  children: ReactNode;
}

interface ContactTabProps {
  contact: ApiContact;
}

interface ContactEducationTabProps {
  educations: ApiContactEducation[];
  certifications: ApiContactCertification[];
}

interface ContactExperienceTabProps {
  employmentHistories: ApiContactEmploymentHistory[];
  references: ApiContactReference[];
}

interface ContactAddressLanguageTabProps {
  addresses: ApiContactAddress[];
  languages: ApiContactLanguage[];
}

function DetailSection({
  title,
  count,
  emptyText,
  children,
}: DetailSectionProps) {
  const isEmpty = count === 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2">
        <CardTitle>{title}</CardTitle>
        {count !== undefined && <Badge variant="secondary">{count}</Badge>}
      </CardHeader>
      <CardContent className="space-y-4">
        {isEmpty ? (
          <p className="text-sm text-muted-foreground">{emptyText}</p>
        ) : (
          children
        )}
      </CardContent>
    </Card>
  );
}

function DetailItem({ title, subtitle, meta, children }: DetailItemProps) {
  return (
    <article className="space-y-4 rounded-lg border p-4">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="font-semibold">{title}</h3>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {meta && (
          <div className="flex flex-wrap items-center gap-2">{meta}</div>
        )}
      </header>
      {children && <DetailGrid>{children}</DetailGrid>}
    </article>
  );
}

function ExternalTextLink({ href, children }: ExternalTextLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-primary hover:underline"
    >
      {children}
      <ExternalLink className="size-3.5" />
    </a>
  );
}

function getDateRange(
  fromDate?: string | null,
  toDate?: string | null,
  isCurrent?: boolean | null,
) {
  const from = safeDateFormat(fromDate, DateFormat.MONTH_YEAR);
  const to = isCurrent
    ? "Present"
    : safeDateFormat(toDate, DateFormat.MONTH_YEAR);

  return `${from} – ${to}`;
}

function valueOrDash(value?: string | null) {
  return value && value.trim() !== "" ? value : "-";
}

export function ContactOverviewTab({ contact }: ContactTabProps) {
  return (
    <>
      <DetailSection title="Personal Information">
        <DetailGrid>
          <DetailField label="First Name" value={contact.firstName} />
          <DetailField
            label="Last Name"
            value={valueOrDash(contact.lastName)}
          />
          <DetailField
            label="Gender"
            value={valueOrDash(getOptionLabel(GENDER_OPTIONS, contact.gender))}
          />
          <DetailField
            label="Date of Birth"
            value={safeDateFormat(contact.dob, DateFormat.LONG_DATE)}
          />
          <DetailField label="Role" value={valueOrDash(contact.role?.name)} />
          <DetailField
            label="School"
            value={valueOrDash(contact.school?.name)}
          />
          <DetailField
            label="LinkedIn"
            value={
              contact.linkedinUrl ? (
                <ExternalTextLink href={contact.linkedinUrl}>
                  View Profile
                </ExternalTextLink>
              ) : (
                "-"
              )
            }
          />
          <DetailField
            label="Bio"
            value={valueOrDash(contact.bio)}
            className="sm:col-span-2 lg:col-span-3"
          />
        </DetailGrid>
      </DetailSection>

      <DetailSection title="Account">
        <DetailGrid>
          <DetailField
            label="Status"
            value={
              <Badge
                variant={contact.deactivatedAt ? "destructive" : "success"}
              >
                {contact.deactivatedAt ? "Inactive" : "Active"}
              </Badge>
            }
          />
          <DetailField
            label="Member Since"
            value={safeDateFormat(contact.createdAt, DateFormat.LONG_DATE)}
          />
          <DetailField
            label="Last Login"
            value={safeDateFormat(
              contact.lastLoggedAt,
              DateFormat.DATE_TIME,
              "Never",
            )}
          />
          <DetailField
            label="Last Updated"
            value={safeDateFormat(contact.updatedAt, DateFormat.DATE_TIME)}
          />
          <DetailField
            label="Failed Login Attempts"
            value={String(contact.failedLoginAttempts ?? 0)}
          />
          {contact.deactivatedAt && (
            <DetailField
              label="Deactivated On"
              value={safeDateFormat(
                contact.deactivatedAt,
                DateFormat.DATE_TIME,
              )}
            />
          )}
        </DetailGrid>
      </DetailSection>
    </>
  );
}

export function ContactInfoTab({ contact }: ContactTabProps) {
  return (
    <>
      <DetailSection
        title="Emails"
        count={contact.emails.length}
        emptyText="No emails added."
      >
        {contact.emails.map((email) => (
          <DetailItem
            key={email.emailId}
            title={
              <a
                href={`mailto:${email.email}`}
                className="inline-flex items-center gap-2 hover:underline"
              >
                <Mail className="size-4 text-muted-foreground" />
                {email.email}
              </a>
            }
            meta={
              <>
                <Badge variant="outline">
                  {getOptionLabel(EMAIL_TYPE_OPTIONS, email.emailType)}
                </Badge>
                <Badge variant={email.verifiedAt ? "success" : "secondary"}>
                  {email.verifiedAt ? "Verified" : "Unverified"}
                </Badge>
              </>
            }
          />
        ))}
      </DetailSection>

      <DetailSection
        title="Phone Numbers"
        count={contact.mobiles.length}
        emptyText="No phone numbers added."
      >
        {contact.mobiles.map((mobile) => (
          <DetailItem
            key={mobile.mobileId}
            title={
              <a
                href={`tel:${mobile.mobile}`}
                className="inline-flex items-center gap-2 hover:underline"
              >
                <Phone className="size-4 text-muted-foreground" />
                {mobile.mobile}
              </a>
            }
            meta={
              <>
                <Badge variant="outline">
                  {getOptionLabel(MOBILE_TYPE_OPTIONS, mobile.mobileType)}
                </Badge>
                <Badge variant={mobile.verifiedAt ? "success" : "secondary"}>
                  {mobile.verifiedAt ? "Verified" : "Unverified"}
                </Badge>
              </>
            }
          />
        ))}
      </DetailSection>
    </>
  );
}

export function ContactEducationTab({
  educations,
  certifications,
}: ContactEducationTabProps) {
  return (
    <>
      <DetailSection
        title="Education"
        count={educations.length}
        emptyText="No education added."
      >
        {educations.map((education) => (
          <DetailItem
            key={education.contactEducationId}
            title={education.nameOfSchool}
            subtitle={joinNonEmpty(
              [education.educationLevel, education.degree],
              " · ",
            )}
            meta={
              education.isCurrentlyPersuing && (
                <Badge variant="success">Currently Pursuing</Badge>
              )
            }
          >
            <DetailField
              label="School Type"
              value={valueOrDash(education.typeOfSchool)}
            />
            <DetailField label="GPA" value={valueOrDash(education.gpa)} />
            <DetailField
              label="Graduation Date"
              value={safeDateFormat(
                education.graduationDate,
                DateFormat.MONTH_YEAR,
              )}
            />
            <DetailField
              label="Location"
              value={valueOrDash(
                joinNonEmpty([education.address, education.state]),
              )}
            />
          </DetailItem>
        ))}
      </DetailSection>

      <DetailSection
        title="Certifications"
        count={certifications.length}
        emptyText="No certifications added."
      >
        {certifications.map((certification) => {
          const isExpired =
            !certification.doesNotExpire &&
            isPastDate(certification.expirationDate);

          return (
            <DetailItem
              key={certification.contactCertificationId}
              title={certification.certificationArea}
              subtitle={
                certification.certificateId &&
                `Certificate ID: ${certification.certificateId}`
              }
              meta={
                <Badge variant={isExpired ? "destructive" : "success"}>
                  {certification.doesNotExpire
                    ? "Does Not Expire"
                    : isExpired
                      ? "Expired"
                      : "Valid"}
                </Badge>
              }
            >
              <DetailField
                label="Issued On"
                value={safeDateFormat(
                  certification.issueDate,
                  DateFormat.LONG_DATE,
                )}
              />
              <DetailField
                label="Expires On"
                value={
                  certification.doesNotExpire
                    ? "Never"
                    : safeDateFormat(
                        certification.expirationDate,
                        DateFormat.LONG_DATE,
                      )
                }
              />
              <DetailField
                label="Issuing Address"
                value={valueOrDash(certification.address)}
              />
            </DetailItem>
          );
        })}
      </DetailSection>
    </>
  );
}

export function ContactExperienceTab({
  employmentHistories,
  references,
}: ContactExperienceTabProps) {
  return (
    <>
      <DetailSection
        title="Employment History"
        count={employmentHistories.length}
        emptyText="No employment history added."
      >
        {employmentHistories.map((employment) => (
          <DetailItem
            key={employment.contactEmploymentHistoryId}
            title={employment.title}
            subtitle={employment.schoolName}
            meta={
              <>
                <span className="text-sm text-muted-foreground">
                  {getDateRange(
                    employment.fromDate,
                    employment.toDate,
                    employment.currentlyWorking,
                  )}
                </span>
                {employment.currentlyWorking && (
                  <Badge variant="success">Current</Badge>
                )}
              </>
            }
          >
            <DetailField
              label="Employer"
              value={valueOrDash(employment.employerName)}
            />
            <DetailField
              label="Employer Contact"
              value={valueOrDash(
                joinNonEmpty(
                  [employment.employerEmail, employment.employerMobile],
                  " · ",
                ),
              )}
            />
            <DetailField
              label="Employer Address"
              value={valueOrDash(
                joinNonEmpty([
                  employment.employerAddressLine1,
                  employment.employerAddressLine2,
                  employment.employerCity,
                  employment.employerState,
                  employment.employerZipcode,
                ]),
              )}
            />
            <DetailField
              label="Can Contact Employer"
              value={employment.canContactEmployer ? "Yes" : "No"}
            />
            <DetailField
              label="Supervisor"
              value={valueOrDash(
                joinNonEmpty(
                  [
                    employment.supervisorName,
                    employment.supervisorEmail,
                    employment.supervisorMobile,
                  ],
                  " · ",
                ),
              )}
            />
            <DetailField
              label="Reason for Leaving"
              value={valueOrDash(employment.reasonForLeaving)}
            />
            <DetailField
              label="Description"
              value={valueOrDash(employment.description)}
              className="sm:col-span-2 lg:col-span-3"
            />
          </DetailItem>
        ))}
      </DetailSection>

      <DetailSection
        title="References"
        count={references.length}
        emptyText="No references added."
      >
        {references.map((reference) => (
          <DetailItem
            key={reference.contactReferenceId}
            title={getFullName(reference.firstName, reference.lastName)}
            subtitle={joinNonEmpty(
              [reference.title, reference.relationship],
              " · ",
            )}
            meta={
              <span className="text-sm text-muted-foreground">
                Known {getDateRange(reference.fromDate, reference.toDate)}
              </span>
            }
          >
            <DetailField label="Email" value={reference.email} />
            <DetailField label="Mobile" value={reference.mobile} />
            <DetailField
              label="Address"
              value={valueOrDash(
                joinNonEmpty([
                  reference.addressLine1,
                  reference.addressLine2,
                  reference.city,
                  reference.state,
                  reference.zipCode,
                  reference.country,
                ]),
              )}
            />
            <DetailField
              label="Reference Letter"
              value={
                reference.referenceLetter ? (
                  <ExternalTextLink href={reference.referenceLetter}>
                    View Letter
                  </ExternalTextLink>
                ) : (
                  "-"
                )
              }
            />
          </DetailItem>
        ))}
      </DetailSection>
    </>
  );
}

export function ContactAddressLanguageTab({
  addresses,
  languages,
}: ContactAddressLanguageTabProps) {
  return (
    <>
      <DetailSection
        title="Addresses"
        count={addresses.length}
        emptyText="No addresses added."
      >
        {addresses.map((address) => {
          const coordinates = address.location?.coordinates;

          return (
            <DetailItem
              key={address.contactAddressId}
              title={
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4 text-muted-foreground" />
                  {address.label}
                </span>
              }
              subtitle={joinNonEmpty([
                address.addressLine1,
                address.addressLine2,
                address.city,
                address.state,
                address.zipCode,
                address.country,
              ])}
              meta={
                coordinates && (
                  <ExternalTextLink
                    href={`https://www.google.com/maps?q=${coordinates[1]},${coordinates[0]}`}
                  >
                    View on Map
                  </ExternalTextLink>
                )
              }
            />
          );
        })}
      </DetailSection>

      <DetailSection
        title="Languages"
        count={languages.length}
        emptyText="No languages added."
      >
        {languages.map((language) => (
          <DetailItem
            key={language.contactLanguageId}
            title={language.languageName}
            meta={
              <>
                <Badge variant="outline">
                  Speaking: {language.speakingAbility}
                </Badge>
                <Badge variant="outline">
                  Reading: {language.readingAbility}
                </Badge>
                <Badge variant="outline">
                  Writing: {language.writingAbility}
                </Badge>
              </>
            }
          />
        ))}
      </DetailSection>
    </>
  );
}

interface DetailGridProps {
  children: React.ReactNode;
}

function DetailGrid({ children }: DetailGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </div>
  );
}
