import { Dialog } from "./Dialog";
import { SocialLinks } from "./SocialLinks";

export function Credits({ onClose }: { onClose: () => void }) {
  return (
    <Dialog title="Credits" onClose={onClose}>
      <div className="dialog-body">
        <div>
          <span className="kicker">IVLIME 2</span>
          <h3 style={{ fontSize: 26, fontWeight: 650, letterSpacing: -0.8, marginTop: 8 }}>
            @spwebfamily-crypto<span className="accent">.</span>
          </h3>
          <p className="muted">IVlime 2 is based on Leila by tshado. The underlying V engine and the earlier IVlime research have their own contributors.</p>
        </div>
        <div className="build-row" style={{ width: "100%" }}>
          <div>
            <strong>Leila by tshado · V engine</strong>
            <small>GPL-3.0 source and patches are credited in the project documentation.</small>
          </div>
        </div>
        <SocialLinks />
        <p className="muted about-fineprint">
          IVlime 2 does not provide the game or any of its files. Rockstar Games and Take-Two Interactive own the related marks. IVlime 2 is not affiliated with them. IVlime 2 is free software under GNU GPL version 3.
        </p>
      </div>
    </Dialog>
  );
}
