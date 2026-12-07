import type { doctorProfiles } from '../content/site';

type Doctor = (typeof doctorProfiles)[number];

type Props = {
  doctor: Doctor;
  className: string;
};

export default function DoctorPortrait({ doctor, className }: Props) {
  return (
    <figure className={className}>
      <img
        src={doctor.image}
        alt={doctor.imageAlt}
        width="900"
        height="1125"
        loading="lazy"
        decoding="async"
        style={{ objectPosition: doctor.imagePosition }}
      />
    </figure>
  );
}
