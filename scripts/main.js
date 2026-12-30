// Long Press Time: a slider for the touch "hold" delay. MIT License.
// The game fixes the delay at 0.3 s when it creates its touch detector, and
// makes a new detector each time the controls are switched.

const KEY = "long-press-time-ms";
const DEFAULT = 300;

const Detector = Packages.arc.input.GestureDetector;
const Reflect = Packages.arc.util.Reflect;

let current = null;
let applied = -1;

function apply(){
    if(Vars.control == null || Vars.control.input == null) return;
    const detector = Vars.control.input.detector;
    if(detector == null) return;

    const ms = Core.settings.getInt(KEY, DEFAULT);
    if(detector === current && ms === applied) return;

    Reflect.set(Detector, detector, "longPressSeconds", new java.lang.Float(ms / 1000));
    current = detector;
    applied = ms;
}

Events.on(ClientLoadEvent, () => {
    if(!Vars.mobile) return;

    Vars.ui.settings.game.sliderPref(KEY, DEFAULT, 100, 1000, 25, i => i + " ms");
    Events.run(Trigger.update, apply);
});
