import { Svg, Path, G, Defs, ClipPath, Rect } from 'react-native-svg';

export const ProfileIcon = ({ color = '#6E757C', size = 28 }) => (
  <Svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <G clipPath="url(#clip0_11200_71006)">
      <Path
        d="M14 17.5C17.866 17.5 21 14.366 21 10.5C21 6.63401 17.866 3.5 14 3.5C10.134 3.5 7 6.63401 7 10.5C7 14.366 10.134 17.5 14 17.5Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M3.5 23.625C5.61859 19.9642 9.46641 17.5 14 17.5C18.5336 17.5 22.3814 19.9642 24.5 23.625"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_11200_71006">
        <Rect width={28} height={28} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);

export default ProfileIcon;
