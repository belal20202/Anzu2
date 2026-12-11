package __PKG__;

import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;

import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

/* ملء الشاشة الثابت: لا يتغير مقاس اللعبة عند ظهور شريط الوقت أو أزرار الهاتف */
public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    Window w = getWindow();
    WindowCompat.setDecorFitsSystemWindows(w, false);
    w.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if (Build.VERSION.SDK_INT >= 28) {
      w.getAttributes().layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
    }
    View web = getBridge().getWebView();
    View root = (View) web.getParent();
    ViewCompat.setOnApplyWindowInsetsListener(w.getDecorView(), (v, insets) -> WindowInsetsCompat.CONSUMED);
    ViewCompat.setOnApplyWindowInsetsListener(root, (v, insets) -> WindowInsetsCompat.CONSUMED);
    ViewCompat.setOnApplyWindowInsetsListener(web, (v, insets) -> WindowInsetsCompat.CONSUMED);
    hideBars();
  }

  @Override
  public void onWindowFocusChanged(boolean hasFocus) {
    super.onWindowFocusChanged(hasFocus);
    if (hasFocus) hideBars();
  }

  private void hideBars() {
    WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
    c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    c.hide(WindowInsetsCompat.Type.systemBars());
  }
}
