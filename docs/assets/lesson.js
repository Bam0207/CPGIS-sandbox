/* Step-by-step lessons with a storybook progress walk and review questions.
   Markdown:  <div class="lesson" markdown>
                <section class="lesson-step" data-step="Short label" markdown> ... </section>
                ...
              </div>
   Questions: <div class="quiz" data-answer="2" markdown>   (answer counts from 1)
                <p class="quiz-q">Question?</p>
                - option
                - option
                <p class="quiz-why">Why the answer is right.</p>
              </div>                                                          */
(function () {
  var SCENE = "<defs>\n <filter id=\"lw-ink\" filterUnits=\"userSpaceOnUse\" x=\"-100\" y=\"-100\" width=\"1600\" height=\"1300\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".06\" numOctaves=\"2\" seed=\"2\" result=\"w\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"w\" scale=\"2.2\" xChannelSelector=\"R\" yChannelSelector=\"G\"/></filter>\n <filter id=\"lw-paint\" filterUnits=\"userSpaceOnUse\" x=\"-100\" y=\"-100\" width=\"1600\" height=\"1300\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".03\" numOctaves=\"3\" seed=\"4\" result=\"n1\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"n1\" scale=\"7\" xChannelSelector=\"R\" yChannelSelector=\"G\" result=\"d\"/><feTurbulence type=\"fractalNoise\" baseFrequency=\".6\" numOctaves=\"2\" seed=\"9\" result=\"n2\"/><feColorMatrix in=\"n2\" type=\"matrix\" values=\"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.4 .3\" result=\"g\"/><feComposite in=\"g\" in2=\"d\" operator=\"in\" result=\"gi\"/><feBlend in=\"d\" in2=\"gi\" mode=\"multiply\"/></filter>\n</defs><rect x=\"-20\" y=\"-20\" width=\"1240\" height=\"210\" fill=\"#b6dd7c\"/><g filter=\"url(#lw-paint)\"><path d=\"M-120.0 58.0 C10.0 -12.0 270.0 -12.0 400.0 58.0 Z\" fill=\"#c8e690\"/><path d=\"M220.0 58.0 C370.0 -2.0 670.0 -2.0 820.0 58.0 Z\" fill=\"#a7d36a\"/><path d=\"M600.0 58.0 C740.0 -16.0 1020.0 -16.0 1160.0 58.0 Z\" fill=\"#c8e690\"/><path d=\"M960.0 58.0 C1070.0 -2.0 1290.0 -2.0 1400.0 58.0 Z\" fill=\"#a7d36a\"/><path d=\"M-20 175 C200 150 420 168 600 158 C800 148 1000 170 1220 156 L1220 200 L-20 200 Z\" fill=\"#9fcf62\"/></g><g filter=\"url(#lw-ink)\"><g transform=\"translate(46 56) scale(0.8)\"><ellipse cx=\"0\" cy=\"1\" rx=\"22\" ry=\"4\" fill=\"#2c4a12\" opacity=\".2\"/><rect x=\"12\" y=\"-36\" width=\"6\" height=\"12\" fill=\"#b8774a\" stroke=\"#3a2416\" stroke-width=\"1.1\"/><path d=\"M-6 -40 q4 -6 0 -10 q-4 -4 2 -9\" stroke=\"#cfc6b8\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" opacity=\".8\"/><rect x=\"-16\" y=\"-20\" width=\"32\" height=\"20\" fill=\"#fbf1d6\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M-20 -19 L0 -36 L20 -19 Z\" fill=\"#d9553a\" stroke=\"#3a2416\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><rect x=\"-4\" y=\"-11\" width=\"8\" height=\"11\" rx=\"3\" fill=\"#8a4a2a\" stroke=\"#3a2416\" stroke-width=\"1\"/><rect x=\"-13\" y=\"-15\" width=\"6\" height=\"6\" fill=\"#8fc3e8\" stroke=\"#3a2416\" stroke-width=\".8\"/><rect x=\"7\" y=\"-15\" width=\"6\" height=\"6\" fill=\"#8fc3e8\" stroke=\"#3a2416\" stroke-width=\".8\"/></g><path d=\"M640.8 34.0 C639.8 36.8 632.8 39.1 628.1 41.5 C623.4 43.9 619.5 47.1 612.7 48.4 C605.8 49.6 594.3 49.8 586.9 48.8 C579.5 47.9 572.0 45.0 568.1 42.5 C564.2 40.1 563.2 36.8 563.4 34.0 C563.5 31.2 564.6 27.7 568.9 25.7 C573.2 23.7 582.4 22.4 589.3 21.9 C596.2 21.3 602.9 21.7 610.4 22.2 C617.9 22.7 629.1 22.9 634.2 24.8 C639.3 26.8 641.8 31.2 640.8 34.0 Z\" fill=\"#e9d79c\" stroke=\"#3a2416\" stroke-width=\"1\"/><path d=\"M635.0 34.0 C635.3 36.1 631.6 38.6 627.7 40.5 C623.7 42.4 617.8 44.7 611.4 45.4 C605.1 46.0 596.5 45.1 589.6 44.3 C582.8 43.6 574.8 42.7 570.4 40.9 C566.1 39.2 563.2 36.2 563.8 34.0 C564.4 31.8 569.7 29.6 574.1 27.9 C578.5 26.3 584.0 24.7 590.0 24.1 C596.0 23.4 604.1 23.3 610.1 24.0 C616.1 24.6 621.9 26.2 626.1 27.9 C630.2 29.5 634.8 31.9 635.0 34.0 Z\" fill=\"#6cc3d5\" stroke=\"#3a2416\" stroke-width=\"1.1\"/><path d=\"M583.0 32.0 q6 -3 12 0 M603.4 38.4 q5 -3 10 0\" stroke=\"#fff\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/><g><ellipse cx=\"93.4\" cy=\"45.1\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M93.4 44.1 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M93.4 26.9 L102.0 41.0 L84.8 41.0 Z\" fill=\"#1f5a24\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M93.4 26.9 L102.0 41.0 L94.4 41.0 Z\" fill=\"#173f1a\" opacity=\".8\"/><path d=\"M93.4 20.7 L100.4 33.2 L86.4 33.2 Z\" fill=\"#1f5a24\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M93.4 20.7 L100.4 33.2 L94.4 33.2 Z\" fill=\"#173f1a\" opacity=\".8\"/><path d=\"M93.4 14.4 L98.1 26.9 L88.7 26.9 Z\" fill=\"#1f5a24\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M93.4 14.4 L98.1 26.9 L94.4 26.9 Z\" fill=\"#173f1a\" opacity=\".8\"/></g><g><ellipse cx=\"119.0\" cy=\"48.9\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M119.0 47.9 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"119.0\" cy=\"36.2\" r=\"8.6\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M126.7 36.2 A8.6 8.6 0 0 1 114.7 43.5 A7.3 7.3 0 0 0 126.7 36.2 Z\" fill=\"#d98a1f\" opacity=\".75\"/><circle cx=\"116.0\" cy=\"32.8\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"161.3\" cy=\"50.2\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M161.3 49.2 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M161.3 32.1 L169.9 46.1 L152.8 46.1 Z\" fill=\"#1f5a24\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M161.3 32.1 L169.9 46.1 L162.3 46.1 Z\" fill=\"#173f1a\" opacity=\".8\"/><path d=\"M161.3 25.8 L168.4 38.3 L154.3 38.3 Z\" fill=\"#1f5a24\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M161.3 25.8 L168.4 38.3 L162.3 38.3 Z\" fill=\"#173f1a\" opacity=\".8\"/><path d=\"M161.3 19.6 L166.0 32.1 L156.7 32.1 Z\" fill=\"#1f5a24\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M161.3 19.6 L166.0 32.1 L162.3 32.1 Z\" fill=\"#173f1a\" opacity=\".8\"/></g><g><ellipse cx=\"194.5\" cy=\"47.2\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M194.5 46.2 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M194.5 29.0 L203.1 43.1 L185.9 43.1 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M194.5 29.0 L203.1 43.1 L195.5 43.1 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M194.5 22.8 L201.5 35.3 L187.5 35.3 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M194.5 22.8 L201.5 35.3 L195.5 35.3 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M194.5 16.5 L199.2 29.0 L189.8 29.0 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M194.5 16.5 L199.2 29.0 L195.5 29.0 Z\" fill=\"#1f5a24\" opacity=\".8\"/></g><g><ellipse cx=\"232.4\" cy=\"47.9\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M232.4 46.9 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"232.4\" cy=\"35.2\" r=\"8.6\" fill=\"#4f9a3a\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M240.1 35.2 A8.6 8.6 0 0 1 228.1 42.5 A7.3 7.3 0 0 0 240.1 35.2 Z\" fill=\"#3a7a2a\" opacity=\".75\"/><circle cx=\"229.4\" cy=\"31.7\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"256.8\" cy=\"46.8\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M256.8 45.8 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"256.8\" cy=\"34.1\" r=\"8.6\" fill=\"#d9553a\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M264.5 34.1 A8.6 8.6 0 0 1 252.5 41.4 A7.3 7.3 0 0 0 264.5 34.1 Z\" fill=\"#a83a22\" opacity=\".75\"/><circle cx=\"253.8\" cy=\"30.7\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"289.0\" cy=\"48.5\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M289.0 47.5 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"289.0\" cy=\"35.8\" r=\"8.6\" fill=\"#e8743b\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M296.7 35.8 A8.6 8.6 0 0 1 284.7 43.1 A7.3 7.3 0 0 0 296.7 35.8 Z\" fill=\"#b8521f\" opacity=\".75\"/><circle cx=\"286.0\" cy=\"32.3\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"334.5\" cy=\"43.8\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M334.5 42.8 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"334.5\" cy=\"31.1\" r=\"8.6\" fill=\"#4f9a3a\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M342.3 31.1 A8.6 8.6 0 0 1 330.3 38.4 A7.3 7.3 0 0 0 342.3 31.1 Z\" fill=\"#3a7a2a\" opacity=\".75\"/><circle cx=\"331.5\" cy=\"27.7\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"359.1\" cy=\"43.3\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M359.1 42.3 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M359.1 25.2 L367.6 39.2 L350.5 39.2 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M359.1 25.2 L367.6 39.2 L360.1 39.2 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M359.1 18.9 L366.1 31.4 L352.0 31.4 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M359.1 18.9 L366.1 31.4 L360.1 31.4 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M359.1 12.7 L363.7 25.2 L354.4 25.2 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M359.1 12.7 L363.7 25.2 L360.1 25.2 Z\" fill=\"#1f5a24\" opacity=\".8\"/></g><g><ellipse cx=\"399.0\" cy=\"49.1\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M399.0 48.1 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"399.0\" cy=\"36.4\" r=\"8.6\" fill=\"#e8743b\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M406.7 36.4 A8.6 8.6 0 0 1 394.7 43.7 A7.3 7.3 0 0 0 406.7 36.4 Z\" fill=\"#b8521f\" opacity=\".75\"/><circle cx=\"396.0\" cy=\"32.9\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"429.2\" cy=\"50.8\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M429.2 49.8 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"429.2\" cy=\"38.1\" r=\"8.6\" fill=\"#4f9a3a\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M436.9 38.1 A8.6 8.6 0 0 1 424.9 45.4 A7.3 7.3 0 0 0 436.9 38.1 Z\" fill=\"#3a7a2a\" opacity=\".75\"/><circle cx=\"426.2\" cy=\"34.7\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"469.1\" cy=\"46.6\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M469.1 45.6 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"469.1\" cy=\"33.9\" r=\"8.6\" fill=\"#e8743b\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M476.8 33.9 A8.6 8.6 0 0 1 464.8 41.2 A7.3 7.3 0 0 0 476.8 33.9 Z\" fill=\"#b8521f\" opacity=\".75\"/><circle cx=\"466.1\" cy=\"30.5\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"500.1\" cy=\"45.0\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M500.1 44.0 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"500.1\" cy=\"32.3\" r=\"8.6\" fill=\"#a8c94a\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M507.8 32.3 A8.6 8.6 0 0 1 495.8 39.6 A7.3 7.3 0 0 0 507.8 32.3 Z\" fill=\"#86a83a\" opacity=\".75\"/><circle cx=\"497.1\" cy=\"28.8\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"540.8\" cy=\"50.1\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M540.8 49.1 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M540.8 32.0 L549.3 46.0 L532.2 46.0 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M540.8 32.0 L549.3 46.0 L541.8 46.0 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M540.8 25.7 L547.8 38.2 L533.7 38.2 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M540.8 25.7 L547.8 38.2 L541.8 38.2 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M540.8 19.5 L545.4 32.0 L536.1 32.0 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M540.8 19.5 L545.4 32.0 L541.8 32.0 Z\" fill=\"#1f5a24\" opacity=\".8\"/></g><g><ellipse cx=\"664.2\" cy=\"44.0\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M664.2 43.0 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M664.2 25.8 L672.8 39.9 L655.6 39.9 Z\" fill=\"#1f5a24\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M664.2 25.8 L672.8 39.9 L665.2 39.9 Z\" fill=\"#173f1a\" opacity=\".8\"/><path d=\"M664.2 19.6 L671.2 32.1 L657.2 32.1 Z\" fill=\"#1f5a24\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M664.2 19.6 L671.2 32.1 L665.2 32.1 Z\" fill=\"#173f1a\" opacity=\".8\"/><path d=\"M664.2 13.3 L668.9 25.8 L659.5 25.8 Z\" fill=\"#1f5a24\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M664.2 13.3 L668.9 25.8 L665.2 25.8 Z\" fill=\"#173f1a\" opacity=\".8\"/></g><g><ellipse cx=\"706.7\" cy=\"46.4\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M706.7 45.4 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M706.7 28.3 L715.3 42.3 L698.2 42.3 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M706.7 28.3 L715.3 42.3 L707.7 42.3 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M706.7 22.0 L713.8 34.5 L699.7 34.5 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M706.7 22.0 L713.8 34.5 L707.7 34.5 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M706.7 15.8 L711.4 28.3 L702.1 28.3 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M706.7 15.8 L711.4 28.3 L707.7 28.3 Z\" fill=\"#1f5a24\" opacity=\".8\"/></g><g><ellipse cx=\"742.5\" cy=\"50.2\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M742.5 49.2 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M742.5 32.0 L751.1 46.1 L734.0 46.1 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M742.5 32.0 L751.1 46.1 L743.5 46.1 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M742.5 25.8 L749.6 38.3 L735.5 38.3 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M742.5 25.8 L749.6 38.3 L743.5 38.3 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M742.5 19.5 L747.2 32.0 L737.9 32.0 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M742.5 19.5 L747.2 32.0 L743.5 32.0 Z\" fill=\"#1f5a24\" opacity=\".8\"/></g><g><ellipse cx=\"766.3\" cy=\"50.1\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M766.3 49.1 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"766.3\" cy=\"37.4\" r=\"8.6\" fill=\"#4f9a3a\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M774.0 37.4 A8.6 8.6 0 0 1 762.0 44.7 A7.3 7.3 0 0 0 774.0 37.4 Z\" fill=\"#3a7a2a\" opacity=\".75\"/><circle cx=\"763.3\" cy=\"33.9\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"809.9\" cy=\"43.8\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M809.9 42.8 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"809.9\" cy=\"31.1\" r=\"8.6\" fill=\"#4f9a3a\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M817.7 31.1 A8.6 8.6 0 0 1 805.7 38.3 A7.3 7.3 0 0 0 817.7 31.1 Z\" fill=\"#3a7a2a\" opacity=\".75\"/><circle cx=\"806.9\" cy=\"27.6\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"847.8\" cy=\"49.7\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M847.8 48.7 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M847.8 31.5 L856.4 45.5 L839.3 45.5 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M847.8 31.5 L856.4 45.5 L848.8 45.5 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M847.8 25.3 L854.9 37.7 L840.8 37.7 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M847.8 25.3 L854.9 37.7 L848.8 37.7 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M847.8 19.0 L852.5 31.5 L843.2 31.5 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M847.8 19.0 L852.5 31.5 L848.8 31.5 Z\" fill=\"#1f5a24\" opacity=\".8\"/></g><g><ellipse cx=\"881.9\" cy=\"46.2\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M881.9 45.2 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M881.9 28.1 L890.5 42.1 L873.3 42.1 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M881.9 28.1 L890.5 42.1 L882.9 42.1 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M881.9 21.8 L888.9 34.3 L874.9 34.3 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M881.9 21.8 L888.9 34.3 L882.9 34.3 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M881.9 15.6 L886.6 28.1 L877.2 28.1 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M881.9 15.6 L886.6 28.1 L882.9 28.1 Z\" fill=\"#1f5a24\" opacity=\".8\"/></g><g><ellipse cx=\"905.1\" cy=\"48.8\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M905.1 47.8 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M905.1 30.6 L913.7 44.7 L896.5 44.7 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M905.1 30.6 L913.7 44.7 L906.1 44.7 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M905.1 24.4 L912.1 36.9 L898.1 36.9 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M905.1 24.4 L912.1 36.9 L906.1 36.9 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M905.1 18.1 L909.8 30.6 L900.4 30.6 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M905.1 18.1 L909.8 30.6 L906.1 30.6 Z\" fill=\"#1f5a24\" opacity=\".8\"/></g><g><ellipse cx=\"941.0\" cy=\"43.1\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M941.0 42.1 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M941.0 25.0 L949.6 39.0 L932.5 39.0 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M941.0 25.0 L949.6 39.0 L942.0 39.0 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M941.0 18.7 L948.1 31.2 L934.0 31.2 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M941.0 18.7 L948.1 31.2 L942.0 31.2 Z\" fill=\"#1f5a24\" opacity=\".8\"/><path d=\"M941.0 12.5 L945.7 25.0 L936.4 25.0 Z\" fill=\"#2e7d32\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M941.0 12.5 L945.7 25.0 L942.0 25.0 Z\" fill=\"#1f5a24\" opacity=\".8\"/></g><g><ellipse cx=\"976.2\" cy=\"43.5\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M976.2 42.5 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"976.2\" cy=\"30.8\" r=\"8.6\" fill=\"#4f9a3a\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M983.9 30.8 A8.6 8.6 0 0 1 971.9 38.1 A7.3 7.3 0 0 0 983.9 30.8 Z\" fill=\"#3a7a2a\" opacity=\".75\"/><circle cx=\"973.2\" cy=\"27.4\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"1017.5\" cy=\"43.8\" rx=\"6.2\" ry=\"1.9\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M1017.5 42.8 v-4.7\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M1017.5 25.7 L1026.1 39.7 L1009.0 39.7 Z\" fill=\"#1f5a24\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1017.5 25.7 L1026.1 39.7 L1018.5 39.7 Z\" fill=\"#173f1a\" opacity=\".8\"/><path d=\"M1017.5 19.4 L1024.6 31.9 L1010.5 31.9 Z\" fill=\"#1f5a24\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1017.5 19.4 L1024.6 31.9 L1018.5 31.9 Z\" fill=\"#173f1a\" opacity=\".8\"/><path d=\"M1017.5 13.2 L1022.2 25.7 L1012.9 25.7 Z\" fill=\"#1f5a24\" stroke=\"#3a2416\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1017.5 13.2 L1022.2 25.7 L1018.5 25.7 Z\" fill=\"#173f1a\" opacity=\".8\"/></g><g><ellipse cx=\"1050.5\" cy=\"44.5\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M1050.5 43.5 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"1050.5\" cy=\"31.8\" r=\"8.6\" fill=\"#e8743b\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M1058.2 31.8 A8.6 8.6 0 0 1 1046.2 39.0 A7.3 7.3 0 0 0 1058.2 31.8 Z\" fill=\"#b8521f\" opacity=\".75\"/><circle cx=\"1047.5\" cy=\"28.3\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g><ellipse cx=\"1083.6\" cy=\"48.4\" rx=\"7.3\" ry=\"2.1\" fill=\"#2c4a12\" opacity=\".2\"/><path d=\"M1083.6 47.4 v-9.4\" stroke=\"#3a2416\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"1083.6\" cy=\"35.7\" r=\"8.6\" fill=\"#e8743b\" stroke=\"#3a2416\" stroke-width=\"1.3\"/><path d=\"M1091.3 35.7 A8.6 8.6 0 0 1 1079.3 43.0 A7.3 7.3 0 0 0 1091.3 35.7 Z\" fill=\"#b8521f\" opacity=\".75\"/><circle cx=\"1080.6\" cy=\"32.3\" r=\"1.9\" fill=\"#fff\" opacity=\".4\"/></g><g transform=\"translate(300.0 48.6) scale(-0.90 0.90)\"><path d=\"M-6 0 v4 M4 0 v4\" stroke=\"#3a2416\" stroke-width=\"1.4\"/><ellipse cx=\"0\" cy=\"-3\" rx=\"9\" ry=\"6\" fill=\"#fff\" stroke=\"#3a2416\" stroke-width=\"1\"/><circle cx=\"-6\" cy=\"-6\" r=\"2.6\" fill=\"#fff\"/><circle cx=\"3\" cy=\"-7.5\" r=\"3\" fill=\"#fff\"/><ellipse cx=\"10\" cy=\"-4\" rx=\"3.2\" ry=\"2.6\" fill=\"#3a2416\"/></g><g transform=\"translate(318.0 50.8) scale(0.90 0.90)\"><path d=\"M-6 0 v4 M4 0 v4\" stroke=\"#3a2416\" stroke-width=\"1.4\"/><ellipse cx=\"0\" cy=\"-3\" rx=\"9\" ry=\"6\" fill=\"#fff\" stroke=\"#3a2416\" stroke-width=\"1\"/><circle cx=\"-6\" cy=\"-6\" r=\"2.6\" fill=\"#fff\"/><circle cx=\"3\" cy=\"-7.5\" r=\"3\" fill=\"#fff\"/><ellipse cx=\"10\" cy=\"-4\" rx=\"3.2\" ry=\"2.6\" fill=\"#3a2416\"/></g><g transform=\"translate(760.0 49.1) scale(0.90 0.90)\"><path d=\"M-6 0 v4 M4 0 v4\" stroke=\"#3a2416\" stroke-width=\"1.4\"/><ellipse cx=\"0\" cy=\"-3\" rx=\"9\" ry=\"6\" fill=\"#fff\" stroke=\"#3a2416\" stroke-width=\"1\"/><circle cx=\"-6\" cy=\"-6\" r=\"2.6\" fill=\"#fff\"/><circle cx=\"3\" cy=\"-7.5\" r=\"3\" fill=\"#fff\"/><ellipse cx=\"10\" cy=\"-4\" rx=\"3.2\" ry=\"2.6\" fill=\"#3a2416\"/></g><g transform=\"translate(780.0 49.7) scale(0.90 0.90)\"><path d=\"M-6 0 v4 M4 0 v4\" stroke=\"#3a2416\" stroke-width=\"1.4\"/><ellipse cx=\"0\" cy=\"-3\" rx=\"9\" ry=\"6\" fill=\"#fff\" stroke=\"#3a2416\" stroke-width=\"1\"/><circle cx=\"-6\" cy=\"-6\" r=\"2.6\" fill=\"#fff\"/><circle cx=\"3\" cy=\"-7.5\" r=\"3\" fill=\"#fff\"/><ellipse cx=\"10\" cy=\"-4\" rx=\"3.2\" ry=\"2.6\" fill=\"#3a2416\"/></g><g transform=\"translate(790.0 49.1) scale(0.90 0.90)\"><path d=\"M-6 0 v4 M4 0 v4\" stroke=\"#3a2416\" stroke-width=\"1.4\"/><ellipse cx=\"0\" cy=\"-3\" rx=\"9\" ry=\"6\" fill=\"#fff\" stroke=\"#3a2416\" stroke-width=\"1\"/><circle cx=\"-6\" cy=\"-6\" r=\"2.6\" fill=\"#fff\"/><circle cx=\"3\" cy=\"-7.5\" r=\"3\" fill=\"#fff\"/><ellipse cx=\"10\" cy=\"-4\" rx=\"3.2\" ry=\"2.6\" fill=\"#3a2416\"/></g><path d=\"M13.0 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"15.6\" cy=\"160.0\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"13.8\" cy=\"162.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"10.9\" cy=\"161.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"10.9\" cy=\"158.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"13.8\" cy=\"157.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"13.0\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M29.2 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"31.8\" cy=\"160.0\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"30.0\" cy=\"162.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"27.1\" cy=\"161.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"27.1\" cy=\"158.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"30.0\" cy=\"157.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"29.2\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M53.5 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"56.1\" cy=\"160.0\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"54.3\" cy=\"162.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"51.4\" cy=\"161.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"51.4\" cy=\"158.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"54.3\" cy=\"157.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"53.5\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M75.2 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"77.8\" cy=\"160.0\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"76.0\" cy=\"162.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"73.1\" cy=\"161.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"73.1\" cy=\"158.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"76.0\" cy=\"157.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"75.2\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M93.4 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"96.0\" cy=\"160.0\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"94.2\" cy=\"162.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"91.3\" cy=\"161.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"91.3\" cy=\"158.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"94.2\" cy=\"157.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"93.4\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M124.7 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"127.3\" cy=\"160.0\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"125.5\" cy=\"162.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"122.6\" cy=\"161.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"122.6\" cy=\"158.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"125.5\" cy=\"157.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"124.7\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M135.0 168.0 q2 -5 1 -8 M139.0 168.0 q0 -6 1 -10 M143.0 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M158.1 168.0 q2 -5 1 -8 M162.1 168.0 q0 -6 1 -10 M166.1 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M183.9 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"186.5\" cy=\"160.0\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"184.7\" cy=\"162.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"181.8\" cy=\"161.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"181.8\" cy=\"158.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"184.7\" cy=\"157.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"183.9\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M207.0 168.0 q2 -5 1 -8 M211.0 168.0 q0 -6 1 -10 M215.0 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M225.4 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"228.0\" cy=\"160.0\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"226.2\" cy=\"162.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"223.3\" cy=\"161.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"223.3\" cy=\"158.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"226.2\" cy=\"157.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"225.4\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M252.5 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"255.1\" cy=\"160.0\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"253.3\" cy=\"162.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"250.4\" cy=\"161.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"250.4\" cy=\"158.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"253.3\" cy=\"157.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"252.5\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M267.5 168.0 q2 -5 1 -8 M271.5 168.0 q0 -6 1 -10 M275.5 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M293.6 168.0 q2 -5 1 -8 M297.6 168.0 q0 -6 1 -10 M301.6 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M319.6 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"322.2\" cy=\"160.0\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"320.4\" cy=\"162.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"317.5\" cy=\"161.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"317.5\" cy=\"158.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"320.4\" cy=\"157.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"319.6\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M338.1 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"340.7\" cy=\"160.0\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"338.9\" cy=\"162.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"336.0\" cy=\"161.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"336.0\" cy=\"158.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"338.9\" cy=\"157.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"338.1\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M360.4 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"363.0\" cy=\"160.0\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"361.2\" cy=\"162.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"358.3\" cy=\"161.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"358.3\" cy=\"158.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"361.2\" cy=\"157.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"360.4\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M378.5 168.0 q2 -5 1 -8 M382.5 168.0 q0 -6 1 -10 M386.5 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M398.3 168.0 q2 -5 1 -8 M402.3 168.0 q0 -6 1 -10 M406.3 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M426.4 168.0 q2 -5 1 -8 M430.4 168.0 q0 -6 1 -10 M434.4 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M442.6 168.0 q2 -5 1 -8 M446.6 168.0 q0 -6 1 -10 M450.6 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M471.4 168.0 q2 -5 1 -8 M475.4 168.0 q0 -6 1 -10 M479.4 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M495.7 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"498.3\" cy=\"160.0\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"496.5\" cy=\"162.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"493.6\" cy=\"161.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"493.6\" cy=\"158.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"496.5\" cy=\"157.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"495.7\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M517.9 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"520.5\" cy=\"160.0\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"518.7\" cy=\"162.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"515.8\" cy=\"161.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"515.8\" cy=\"158.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"518.7\" cy=\"157.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"517.9\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M530.6 168.0 q2 -5 1 -8 M534.6 168.0 q0 -6 1 -10 M538.6 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M553.6 168.0 q2 -5 1 -8 M557.6 168.0 q0 -6 1 -10 M561.6 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M586.7 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"589.3\" cy=\"160.0\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"587.5\" cy=\"162.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"584.6\" cy=\"161.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"584.6\" cy=\"158.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"587.5\" cy=\"157.5\" r=\"2\" fill=\"#ffffff\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"586.7\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M604.7 168.0 q2 -5 1 -8 M608.7 168.0 q0 -6 1 -10 M612.7 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M620.6 168.0 q2 -5 1 -8 M624.6 168.0 q0 -6 1 -10 M628.6 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M642.8 168.0 q2 -5 1 -8 M646.8 168.0 q0 -6 1 -10 M650.8 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M666.0 168.0 q2 -5 1 -8 M670.0 168.0 q0 -6 1 -10 M674.0 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M688.0 168.0 q2 -5 1 -8 M692.0 168.0 q0 -6 1 -10 M696.0 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M707.6 168.0 q2 -5 1 -8 M711.6 168.0 q0 -6 1 -10 M715.6 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M731.0 168.0 q2 -5 1 -8 M735.0 168.0 q0 -6 1 -10 M739.0 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M749.2 168.0 q2 -5 1 -8 M753.2 168.0 q0 -6 1 -10 M757.2 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M773.3 168.0 q2 -5 1 -8 M777.3 168.0 q0 -6 1 -10 M781.3 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M802.3 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"804.9\" cy=\"160.0\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"803.1\" cy=\"162.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"800.2\" cy=\"161.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"800.2\" cy=\"158.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"803.1\" cy=\"157.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"802.3\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M826.2 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"828.8\" cy=\"160.0\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"827.0\" cy=\"162.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"824.1\" cy=\"161.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"824.1\" cy=\"158.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"827.0\" cy=\"157.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"826.2\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M848.2 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"850.8\" cy=\"160.0\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"849.0\" cy=\"162.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"846.1\" cy=\"161.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"846.1\" cy=\"158.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"849.0\" cy=\"157.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"848.2\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M866.2 168.0 q2 -5 1 -8 M870.2 168.0 q0 -6 1 -10 M874.2 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M885.4 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"888.0\" cy=\"160.0\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"886.2\" cy=\"162.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"883.3\" cy=\"161.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"883.3\" cy=\"158.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"886.2\" cy=\"157.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"885.4\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M915.1 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"917.7\" cy=\"160.0\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"915.9\" cy=\"162.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"913.0\" cy=\"161.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"913.0\" cy=\"158.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"915.9\" cy=\"157.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"915.1\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M936.5 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"939.1\" cy=\"160.0\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"937.3\" cy=\"162.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"934.4\" cy=\"161.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"934.4\" cy=\"158.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"937.3\" cy=\"157.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"936.5\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M956.8 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"959.4\" cy=\"160.0\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"957.6\" cy=\"162.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"954.7\" cy=\"161.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"954.7\" cy=\"158.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"957.7\" cy=\"157.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"956.8\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M969.4 168.0 q2 -5 1 -8 M973.4 168.0 q0 -6 1 -10 M977.4 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M1004.6 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"1007.2\" cy=\"160.0\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1005.4\" cy=\"162.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1002.5\" cy=\"161.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1002.5\" cy=\"158.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1005.4\" cy=\"157.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1004.6\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M1022.6 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"1025.2\" cy=\"160.0\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1023.4\" cy=\"162.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1020.5\" cy=\"161.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1020.5\" cy=\"158.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1023.4\" cy=\"157.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1022.6\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M1045.8 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"1048.4\" cy=\"160.0\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1046.6\" cy=\"162.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1043.7\" cy=\"161.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1043.7\" cy=\"158.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1046.6\" cy=\"157.5\" r=\"2\" fill=\"#c77dd6\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1045.8\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M1061.6 168.0 q2 -5 1 -8 M1065.6 168.0 q0 -6 1 -10 M1069.6 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M1088.3 168.0 q2 -5 1 -8 M1092.3 168.0 q0 -6 1 -10 M1096.3 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M1105.9 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"1108.5\" cy=\"160.0\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1106.7\" cy=\"162.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1103.8\" cy=\"161.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1103.8\" cy=\"158.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1106.7\" cy=\"157.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1105.9\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M1131.7 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"1134.3\" cy=\"160.0\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1132.5\" cy=\"162.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1129.6\" cy=\"161.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1129.6\" cy=\"158.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1132.6\" cy=\"157.5\" r=\"2\" fill=\"#e85a4a\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1131.7\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M1151.3 168.0 v-7\" stroke=\"#3f8f2a\" stroke-width=\"1.3\"/><circle cx=\"1153.9\" cy=\"160.0\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1152.1\" cy=\"162.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1149.2\" cy=\"161.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1149.2\" cy=\"158.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1152.2\" cy=\"157.5\" r=\"2\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".5\"/><circle cx=\"1151.3\" cy=\"160.0\" r=\"1.4\" fill=\"#F6B04A\"/><path d=\"M1173.5 168.0 q2 -5 1 -8 M1177.5 168.0 q0 -6 1 -10 M1181.5 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M1197.5 168.0 q2 -5 1 -8 M1201.5 168.0 q0 -6 1 -10 M1205.5 168.0 q-1 -5 2 -8\" stroke=\"#4f9a2a\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/></g>";
  var SCENE_FRONT = "<g filter=\"url(#lw-ink)\"><g transform=\"translate(1150 60) scale(0.72)\"><ellipse cx=\"0\" cy=\"1\" rx=\"34\" ry=\"5\" fill=\"#2c4a12\" opacity=\".2\"/><rect x=\"-22\" y=\"-24\" width=\"44\" height=\"24\" fill=\"#fbf1d6\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><rect x=\"-30.0\" y=\"-34\" width=\"12\" height=\"34\" fill=\"#fbf1d6\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M-32.0 -34 L-24 -49.6 L-16.0 -34 Z\" fill=\"#d9553a\" stroke=\"#3a2416\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M-24 -49.6 v-8\" stroke=\"#3a2416\" stroke-width=\"1\"/><path d=\"M-24 -57.6 l7 2.5 l-7 2.5 Z\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".6\"/><rect x=\"18.0\" y=\"-34\" width=\"12\" height=\"34\" fill=\"#fbf1d6\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M16.0 -34 L24 -49.6 L32.0 -34 Z\" fill=\"#d9553a\" stroke=\"#3a2416\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M24 -49.6 v-8\" stroke=\"#3a2416\" stroke-width=\"1\"/><path d=\"M24 -57.6 l7 2.5 l-7 2.5 Z\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".6\"/><rect x=\"-8.0\" y=\"-42\" width=\"16\" height=\"42\" fill=\"#fbf1d6\" stroke=\"#3a2416\" stroke-width=\"1.2\"/><path d=\"M-10.0 -42 L0 -62.8 L10.0 -42 Z\" fill=\"#4a73b8\" stroke=\"#3a2416\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M0 -62.8 v-8\" stroke=\"#3a2416\" stroke-width=\"1\"/><path d=\"M0 -70.8 l7 2.5 l-7 2.5 Z\" fill=\"#F6B04A\" stroke=\"#3a2416\" stroke-width=\".6\"/><path d=\"M-6 0 v-9 a6 6 0 0 1 12 0 v9 Z\" fill=\"#8a4a2a\" stroke=\"#3a2416\" stroke-width=\"1\"/></g></g>";
  var SVGNS = 'http://www.w3.org/2000/svg';

  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || 'null');
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function svg(tag, attrs) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  function buildQuiz(q, onCorrect, onFirst) {
    var answered = false;
    var answer = parseInt(q.getAttribute('data-answer'), 10) - 1;
    var list = q.querySelector('ul, ol');
    var why = q.querySelector('.quiz-why');
    if (!list) return;
    var tag = el('p', 'quiz-tag', 'Check your understanding');
    q.insertBefore(tag, q.firstChild);
    var opts = el('div', 'quiz-options');
    var items = Array.prototype.slice.call(list.children);
    var buttons = items.map(function (li, i) {
      var b = el('button', 'quiz-option');
      b.type = 'button';
      var letter = el('span', 'quiz-letter', 'ABCDEFG'[i]);
      var text = el('span', 'quiz-text');
      text.innerHTML = li.innerHTML;
      b.appendChild(letter); b.appendChild(text);
      opts.appendChild(b);
      return b;
    });
    list.parentNode.replaceChild(opts, list);
    var verdict = el('p', 'quiz-verdict');
    verdict.setAttribute('aria-live', 'polite');
    opts.parentNode.insertBefore(verdict, why || null);
    if (why) why.hidden = true;
    q._reset = function () {
      answered = false; verdict.textContent = ''; if (why) why.hidden = true;
      buttons.forEach(function (o) { o.classList.remove('is-right', 'is-wrong'); });
    };
    buttons.forEach(function (b, i) {
      b.addEventListener('click', function () {
        buttons.forEach(function (o, j) {
          o.classList.remove('is-right', 'is-wrong');
          if (j === answer) o.classList.add('is-right');
        });
        if (i !== answer) b.classList.add('is-wrong');
        verdict.textContent = i === answer ? 'Correct!' : 'Not quite. The answer is ' + 'ABCDEFG'[answer] + '.';
        if (why) why.hidden = false;
        if (!answered) { answered = true; if (onFirst) onFirst(i === answer); }
        if (i === answer && onCorrect) onCorrect();
      });
    });
  }


  // ---- a burst of storybook confetti from an element
  function confetti(from) {
    var c = document.createElement('canvas');
    c.className = 'cp-confetti';
    var dpr = window.devicePixelRatio || 1, Wd = window.innerWidth, Hd = window.innerHeight;
    c.width = Wd * dpr; c.height = Hd * dpr;
    document.body.appendChild(c);
    var x = c.getContext('2d'); x.scale(dpr, dpr);
    var r = from.getBoundingClientRect(), ox = r.left + r.width / 2, oy = r.top + r.height / 2;
    var colors = ['#BD8B13', '#F8E08E', '#154734', '#e85a4a', '#7fbf3f', '#6cc3d5', '#ffffff'];
    var bits = [];
    for (var k = 0; k < 170; k++) {
      var a = -Math.PI / 2 + (Math.random() - .5) * 2.2, v = 7 + Math.random() * 9;
      bits.push({ x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: 6 + Math.random() * 6, h: 4 + Math.random() * 5,
                  rot: Math.random() * 6, vr: (Math.random() - .5) * .35, c: colors[k % colors.length], star: k % 9 === 0 });
    }
    var t0 = performance.now();
    function star(cx, cy, s) {
      x.beginPath();
      for (var q = 0; q < 10; q++) { var rr = q % 2 ? s * .45 : s, aa = q * Math.PI / 5 - Math.PI / 2; x.lineTo(cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr); }
      x.closePath(); x.fill(); x.stroke();
    }
    function tick(now) {
      var t = now - t0;
      x.clearRect(0, 0, Wd, Hd);
      bits.forEach(function (b) {
        b.vy += .28; b.vx *= .985; b.x += b.vx; b.y += b.vy; b.rot += b.vr;
        x.save(); x.translate(b.x, b.y); x.rotate(b.rot);
        x.globalAlpha = Math.max(0, 1 - t / 2400);
        x.fillStyle = b.c; x.strokeStyle = '#3a2416'; x.lineWidth = 1;
        if (b.star) star(0, 0, 8); else { x.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); x.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h); }
        x.restore();
      });
      if (t < 2400) requestAnimationFrame(tick); else c.remove();
    }
    requestAnimationFrame(tick);
  }


  // ---- optional end-of-topic review: <div class="review-quiz" data-title="..."> with several .quiz blocks
  function buildReview(box) {
    var qs = Array.prototype.slice.call(box.querySelectorAll('.quiz'));
    if (!qs.length) return;
    var title = box.getAttribute('data-title') || 'Review quiz';
    var score = 0, at = 0;
    var intro = el('div', 'review-quiz__intro');
    intro.innerHTML = '<span class="review-quiz__tag">Optional</span>';
    var h = el('h3', 'review-quiz__title', title); intro.appendChild(h);
    intro.appendChild(el('p', 'review-quiz__sub', qs.length + ' questions on everything in this topic. Takes about ' + Math.max(2, Math.round(qs.length / 2)) + ' minutes.'));
    var start = el('button', 'review-quiz__start', 'Start the review'); start.type = 'button';
    intro.appendChild(start);
    var body = el('div', 'review-quiz__body'); body.hidden = true;
    var count = el('p', 'review-quiz__count');
    var dots = el('div', 'review-quiz__dots');
    var dotEls = qs.map(function () { var d = el('span', 'review-quiz__dot'); dots.appendChild(d); return d; });
    var head = el('div', 'review-quiz__head'); head.appendChild(count); head.appendChild(dots);
    body.appendChild(head);
    var results = [];
    qs.forEach(function (q, i) {
      body.appendChild(q);
      buildQuiz(q, null, function (ok) { results[i] = ok; if (ok) score++; dotEls[i].classList.add(ok ? 'is-right' : 'is-wrong'); nextB.disabled = false; });
    });
    var nav = el('div', 'review-quiz__nav');
    var nextB = el('button', 'lesson-btn lesson-btn--next', 'Next question'); nextB.type = 'button';
    nav.appendChild(nextB); body.appendChild(nav);
    var end = el('div', 'review-quiz__end'); end.hidden = true;
    var again = el('button', 'lesson-btn lesson-btn--back', 'Try again'); again.type = 'button';
    box.innerHTML = ''; box.appendChild(intro); box.appendChild(body); box.appendChild(end);
    function show() {
      qs.forEach(function (q, i) { q.hidden = i !== at; });
      count.textContent = 'Question ' + (at + 1) + ' of ' + qs.length;
      dotEls.forEach(function (d, i) { d.classList.toggle('is-current', i === at); });
      nextB.textContent = at === qs.length - 1 ? 'See my score' : 'Next question';
      nextB.disabled = results[at] === undefined;
    }
    function finish() {
      body.hidden = true; end.hidden = false;
      var msg = score === qs.length ? 'Perfect score!' : score >= qs.length * 0.7 ? 'Nice work!' : 'Worth another look.';
      end.innerHTML = '<p class="review-quiz__score"><strong>' + score + ' / ' + qs.length + '</strong> ' + msg + '</p>' +
        (score < qs.length ? '<p class="review-quiz__sub">Tap a step on the map above to revisit anything you missed.</p>' : '');
      end.appendChild(again);
      if (score === qs.length && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) confetti(end);
    }
    start.addEventListener('click', function () { intro.hidden = true; body.hidden = false; show(); });
    nextB.addEventListener('click', function () { if (at < qs.length - 1) { at++; show(); } else finish(); });
    again.addEventListener('click', function () {
      score = 0; at = 0; results = [];
      qs.forEach(function (q) { q._reset(); });
      dotEls.forEach(function (d) { d.className = 'review-quiz__dot'; });
      end.hidden = true; body.hidden = false; show();
    });
  }

  // ---- labs: remember opened labs; add a "mark complete" button at the end of each lab page
  function trackLab() {
    var m = location.pathname.match(/labs\/lab(\d+)(\.html|\/)?$/);
    if (!m) return;
    var id = String(parseInt(m[1], 10));
    var seen = store('cp-labs-opened') || [];
    if (seen.indexOf(id) === -1) { seen.push(id); store('cp-labs-opened', seen); }
    var content = document.querySelector('.md-content__inner');
    if (!content || content.querySelector('.lab-done')) return;
    var wrap = el('div', 'lesson-finish lab-done');
    var b = el('button', 'lesson-finish__btn');
    b.type = 'button';
    function label() {
      var done = (store('cp-labs-done') || []).indexOf(id) !== -1;
      b.textContent = done ? 'Lab ' + id + ' complete ✓' : 'Mark Lab ' + id + ' complete';
      b.classList.toggle('is-done', done);
    }
    b.addEventListener('click', function () {
      var done = store('cp-labs-done') || [], k = done.indexOf(id);
      if (k === -1) { done.push(id); if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) confetti(b); }
      else done.splice(k, 1);
      store('cp-labs-done', done); label();
    });
    label(); wrap.appendChild(b); content.appendChild(wrap);
  }

  function buildLesson(lesson) {
    var steps = Array.prototype.slice.call(lesson.querySelectorAll(':scope > .lesson-step'));
    if (!steps.length) return;
    var key = 'cp-lesson:' + location.pathname;
    var saved = store(key) || { at: 0, done: [] };
    var done = {};
    (saved.done || []).forEach(function (i) { done[i] = true; });
    var at = Math.min(saved.at || 0, steps.length - 1);

    // ---- the walk: one storybook strip that scales evenly; on narrow screens it pans to follow the sheep
    var walk = el('nav', 'lesson-walk');
    walk.setAttribute('aria-label', 'Steps in this topic');
    var W = 1200, H = 170, n = steps.length, INK = '#3a2416';
    var pts = steps.map(function (s, i) {
      return [110 + i * (W - 220) / Math.max(1, n - 1), i % 2 ? 114 : 82];
    });
    var art = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, 'class': 'lesson-walk__art', role: 'presentation' });
    var scene = svg('g', {}); scene.innerHTML = SCENE; art.appendChild(scene);
    function seg(a, b) {
      var mx = (a[0] + b[0]) / 2;
      return ' C' + mx + ' ' + a[1] + ' ' + mx + ' ' + b[1] + ' ' + b[0] + ' ' + b[1];
    }
    var d = 'M-20 ' + (pts[0][1] - 8) + ' C40 ' + (pts[0][1] - 8) + ' 60 ' + pts[0][1] + ' ' + pts[0][0] + ' ' + pts[0][1];
    for (var i = 1; i < n; i++) d += seg(pts[i - 1], pts[i]);
    d += ' C' + (W - 60) + ' ' + pts[n - 1][1] + ' ' + (W - 50) + ' 62 ' + (W - 50) + ' 56';
    var trailG = svg('g', { filter: 'url(#lw-ink)' });
    trailG.appendChild(svg('path', { d: d, fill: 'none', stroke: INK, 'stroke-width': 21, 'stroke-linecap': 'round' }));
    trailG.appendChild(svg('path', { d: d, fill: 'none', stroke: '#f3dfa8', 'stroke-width': 17, 'stroke-linecap': 'round' }));
    trailG.appendChild(svg('path', { d: d, fill: 'none', stroke: '#e2c98a', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-dasharray': '1 11', opacity: 0.9 }));
    art.appendChild(trailG);
    var frontG = svg('g', {}); frontG.innerHTML = SCENE_FRONT;
    var trails = [];
    for (i = 0; i < n; i++) {
      var sd = i === 0 ? 'M-20 ' + (pts[0][1] - 8) + ' C40 ' + (pts[0][1] - 8) + ' 60 ' + pts[0][1] + ' ' + pts[0][0] + ' ' + pts[0][1]
                       : 'M' + pts[i - 1][0] + ' ' + pts[i - 1][1] + seg(pts[i - 1], pts[i]);
      var t = svg('path', { d: sd, fill: 'none', stroke: '#BD8B13', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': '2 9', 'class': 'lesson-walk__done' });
      art.appendChild(t); trails.push(t);
    }
    art.appendChild(frontG);
    var stations = steps.map(function (s, i) {
      var label = s.getAttribute('data-step') || ('Step ' + (i + 1));
      var g = svg('g', { 'class': 'lesson-station', tabindex: '0', role: 'button', 'aria-label': 'Step ' + (i + 1) + ': ' + label, transform: 'translate(' + pts[i][0] + ' ' + pts[i][1] + ')' });
      var lift = svg('g', { 'class': 'lesson-station__lift' });
      lift.appendChild(svg('ellipse', { cx: 0, cy: 15, rx: 15, ry: 4, fill: '#2c4a12', opacity: 0.25 }));
      lift.appendChild(svg('circle', { 'class': 'lesson-station__ring', r: 22, fill: 'none', stroke: '#F8E08E', 'stroke-width': 5 }));
      lift.appendChild(svg('circle', { 'class': 'lesson-station__coin', r: 16, stroke: INK, 'stroke-width': 2.2 }));
      var num = svg('text', { 'class': 'lesson-station__num', y: 6, 'text-anchor': 'middle' }); num.textContent = String(i + 1);
      lift.appendChild(num);
      lift.appendChild(svg('path', { 'class': 'lesson-station__check', d: 'M-7 0 l5 5 l9 -10', fill: 'none', stroke: '#fff', 'stroke-width': 3.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      var tag = svg('g', { 'class': 'lesson-station__tag', transform: 'translate(0 34)' });
      var ribbon = svg('path', { fill: '#154734', stroke: '#BD8B13', 'stroke-width': 1.8, 'stroke-linejoin': 'round' });
      var txt = svg('text', { y: 5, 'text-anchor': 'middle' }); txt.textContent = label;
      tag.appendChild(ribbon); tag.appendChild(txt);
      g.appendChild(tag); g.appendChild(lift);
      g._fit = function () {
        var w = 0;
        try { w = txt.getComputedTextLength(); } catch (e) {}
        if (!w) w = label.length * 7.4;
        var hw = w / 2 + 12;
        ribbon.setAttribute('d', 'M' + (-hw - 8) + ' -11 L' + hw + ' -11 L' + (hw + 8) + ' -11 L' + (hw + 2) + ' 0 L' + (hw + 8) + ' 11 L' + (-hw - 8) + ' 11 L' + (-hw - 2) + ' 0 Z');
      };
      g.addEventListener('click', function () { go(i, true); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i, true); } });
      art.appendChild(g);
      return g;
    });
    var sheepG = svg('g', { 'class': 'lesson-walk__sheep', 'aria-hidden': 'true' });
    sheepG.innerHTML = '<g class="lesson-walk__hop"><g transform="scale(1.75)"><path d="M-6 0 v4 M4 0 v4" stroke="#3a2416" stroke-width="1.4"/><ellipse cx="0" cy="-3" rx="9" ry="6" fill="#fff" stroke="#3a2416" stroke-width="1"/><circle cx="-6" cy="-6" r="2.6" fill="#fff"/><circle cx="3" cy="-7.5" r="3" fill="#fff"/><ellipse cx="10" cy="-4" rx="3.2" ry="2.6" fill="#3a2416"/><path d="M9 -6 l-2 -2" stroke="#3a2416" stroke-width="1.2"/></g></g>';
    art.appendChild(sheepG);
    walk.appendChild(art);
    function fitLabels() { stations.forEach(function (g) { g._fit(); }); }
    var narrow = false;
    function frame() {
      var cw = walk.clientWidth || 0;
      narrow = cw > 0 && cw < 640;
      var vw = narrow ? 560 : W;
      var x = narrow ? Math.max(0, Math.min(W - vw, pts[at][0] - vw / 2)) : 0;
      art.setAttribute('viewBox', x + ' 0 ' + vw + ' ' + H);
      walk.style.aspectRatio = vw + ' / ' + H;
      if (bar) lesson.style.setProperty('--cp-bar', (bar.offsetHeight + 18) + 'px');
    }
    window.addEventListener('resize', frame);
    var count = el('p', 'lesson-count');
    var bar = el('div', 'lesson-bar');
    bar.appendChild(walk); bar.appendChild(count);
    lesson.insertBefore(bar, lesson.firstChild);

    // ---- step controls
    steps.forEach(function (s, i) {
      s.setAttribute('aria-label', 'Step ' + (i + 1) + ' of ' + n + ': ' + (s.getAttribute('data-step') || ''));
      var quizzes = Array.prototype.slice.call(s.querySelectorAll(':scope > .quiz'));
      var review = s.querySelector(':scope > .review-quiz');
      if (review) s.removeChild(review);
      quizzes.forEach(function (q) {
        buildQuiz(q, function () { done[i] = true; save(); paint(); });
      });
      // two columns: the reading on the left, the question and buttons on the right
      var main = el('div', 'lesson-main');
      var side = el('aside', 'lesson-side');
      Array.prototype.slice.call(s.childNodes).forEach(function (c) {
        if (quizzes.indexOf(c) === -1) main.appendChild(c);
      });
      quizzes.forEach(function (q) { side.appendChild(q); });
      s.appendChild(main); s.appendChild(side);
      if (review) { s.appendChild(review); buildReview(review); }
      var nav = el('div', 'lesson-nav');
      var back = el('button', 'lesson-btn lesson-btn--back', 'Back');
      back.type = 'button'; back.disabled = i === 0;
      back.addEventListener('click', function () { go(i - 1, true); });
      nav.appendChild(back);
      if (i < n - 1) {
        var next = el('button', 'lesson-btn lesson-btn--next', 'Next: ' + (steps[i + 1].getAttribute('data-step') || 'next step'));
        next.type = 'button';
        next.addEventListener('click', function () { done[i] = true; go(i + 1, true); });
        nav.appendChild(next);
      }
      side.appendChild(nav);
      if (i === n - 1) {
        var topic = lesson.getAttribute('data-topic') || '';
        var fin = el('div', 'lesson-finish lesson-finish--row');
        var fb = el('button', 'lesson-finish__btn', 'Finish Topic ' + topic);
        fb.type = 'button';
        var note = el('p', 'lesson-finish__note');
        note.setAttribute('aria-live', 'polite');
        var right = el('div', 'lesson-finish__right');
        right.appendChild(fb); right.appendChild(note);
        fin.appendChild(back); fin.appendChild(right);
        if (!side.querySelector('.quiz')) side.remove();
        s.appendChild(fin);
        fb.addEventListener('click', function () {
          done[i] = true; save(); paint();
          var all = store('cp-topics-done') || [];
          if (topic && all.indexOf(topic) === -1) all.push(topic);
          store('cp-topics-done', all);
          fb.disabled = true; fb.textContent = 'Topic ' + topic + ' complete!';
          note.textContent = 'Nice work! Taking you back to the Topics page…';
          var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (!calm) confetti(fb);
          var to = lesson.getAttribute('data-finish') || 'index.html';
          setTimeout(function () { location.href = to + (to.indexOf('?') < 0 ? '?done=' : '&done=') + encodeURIComponent(topic); }, calm ? 1800 : 2800);
        });
      }
    });

    function save() {
      store(key, { at: at, done: Object.keys(done).map(Number) });
    }
    var dir = '';
    function paint() {
      steps.forEach(function (s, i) {
        s.hidden = i !== at;
        s.classList.remove('is-enter-next', 'is-enter-back');
        if (i === at && dir) { void s.offsetWidth; s.classList.add(dir === 'next' ? 'is-enter-next' : 'is-enter-back'); }
      });
      dir = '';
      stations.forEach(function (g, i) {
        g.classList.toggle('is-current', i === at);
        g.classList.toggle('is-done', !!done[i] && i !== at);
        g.setAttribute('aria-current', i === at ? 'step' : 'false');
      });
      trails.forEach(function (t, i) { t.style.opacity = i <= at ? 1 : 0; });
      sheepG.style.transform = 'translate(' + (pts[at][0] - 2) + 'px,' + (pts[at][1] - 25) + 'px)';
      frame();
      count.textContent = 'Step ' + (at + 1) + ' of ' + n;
    }
    function go(i, focus) {
      var to = Math.max(0, Math.min(n - 1, i));
      dir = to > at ? 'next' : to < at ? 'back' : '';
      at = to;
      save(); paint();
      window.dispatchEvent(new Event('resize'));
      steps[at].querySelectorAll('.tl-scroll').forEach(function (t) { if (t._refresh) t._refresh(); });          // lets maps inside a step size themselves
      if (focus) {
        var h = steps[at].querySelector('h2, h3');
        if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
        var top = lesson.getBoundingClientRect().top + window.scrollY - 60;
        if (window.scrollY > top) window.scrollTo({ top: top, behavior: 'smooth' });
      }
    }
    function openHash() {
      if (!location.hash) return;
      var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!target) return;
      for (var k = 0; k < steps.length; k++) {
        if (steps[k].contains(target)) { go(k, false); target.scrollIntoView(); return; }
      }
    }
    document.addEventListener('keydown', function (e) {
      var t = e.target;
      if (e.altKey || e.ctrlKey || e.metaKey || (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))) return;
      if (e.key === 'ArrowRight' && at < n - 1) { done[at] = true; go(at + 1, true); }
      else if (e.key === 'ArrowLeft' && at > 0) go(at - 1, true);
    });
    lesson.classList.add('is-ready');
    paint();
    fitLabels();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitLabels);
    openHash();
    window.addEventListener('hashchange', openHash);
  }


  // ---- picture timeline: <div class="tl-scroll"> with <figure class="tl-card" data-year="1854"> items
  function buildTimeline(box) {
    var cards = Array.prototype.slice.call(box.querySelectorAll('.tl-card'));
    if (!cards.length) return;
    var track = el('div', 'tl-track');
    cards.forEach(function (c) { track.appendChild(c); });
    var rail = el('div', 'tl-rail');
    var fill = el('span', 'tl-rail__fill'); rail.appendChild(fill);
    var chips = cards.map(function (c, i) {
      var b = el('button', 'tl-chip', c.getAttribute('data-year'));
      b.type = 'button';
      b.addEventListener('click', function () { show(i); });
      rail.appendChild(b); return b;
    });
    var prev = el('button', 'tl-arrow tl-arrow--prev'); prev.type = 'button'; prev.setAttribute('aria-label', 'Earlier'); prev.textContent = '‹';
    var next = el('button', 'tl-arrow tl-arrow--next'); next.type = 'button'; next.setAttribute('aria-label', 'Later'); next.textContent = '›';
    var stage = el('div', 'tl-stage');
    stage.appendChild(prev); stage.appendChild(track); stage.appendChild(next);
    box.innerHTML = ''; box.appendChild(rail); box.appendChild(stage);
    var cur = 0;
    function show(i) {
      cur = Math.max(0, Math.min(cards.length - 1, i));
      track.scrollTo({ left: cards[cur].offsetLeft - track.offsetLeft - (track.clientWidth - cards[cur].clientWidth) / 2, behavior: 'smooth' });
    }
    function mark() {
      var mid = track.scrollLeft + track.clientWidth / 2, best = 0, bd = 1e9;
      cards.forEach(function (c, i) {
        var cm = c.offsetLeft - track.offsetLeft + c.clientWidth / 2, dd = Math.abs(cm - mid);
        if (dd < bd) { bd = dd; best = i; }
      });
      cur = best;
      cards.forEach(function (c, i) { c.classList.toggle('is-current', i === cur); });
      chips.forEach(function (b, i) { b.classList.toggle('is-current', i === cur); b.classList.toggle('is-past', i < cur); });
      fill.style.width = (cards.length > 1 ? cur / (cards.length - 1) * 100 : 0) + '%';
      prev.disabled = cur === 0; next.disabled = cur === cards.length - 1;
    }
    prev.addEventListener('click', function () { show(cur - 1); });
    next.addEventListener('click', function () { show(cur + 1); });
    cards.forEach(function (c, i) { c.addEventListener('click', function () { if (i !== cur) show(i); }); });
    var raf = 0;
    track.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(mark); });
    window.addEventListener('resize', mark);
    box.classList.add('is-ready');
    mark();
    box._refresh = function () { mark(); };
  }

  function markTopics() {
    var just = new URLSearchParams(location.search).get('done');
    [['topic', 'cp-topics-done', null], ['lab', 'cp-labs-done', 'cp-labs-opened']].forEach(function (kind) {
      var all = store(kind[1]) || [], opened = kind[2] ? (store(kind[2]) || []) : [];
      document.querySelectorAll('[data-' + kind[0] + '-card]').forEach(function (c) {
        var id = c.getAttribute('data-' + kind[0] + '-card');
        var isDone = all.indexOf(id) !== -1, isOpen = opened.indexOf(id) !== -1;
        c.classList.toggle('is-done', isDone);
        c.classList.toggle('is-open', !isDone && isOpen);
        var st = c.querySelector('.topic-card__status');
        if (st && !c.classList.contains('is-soon')) st.textContent = isDone ? 'Completed' : isOpen ? 'In progress' : 'Not started';
        if (kind[0] === 'topic' && just === id) c.classList.add('is-new');
      });
      var count = document.querySelector('[data-' + kind[0] + 's-count]');
      if (count) count.textContent = all.length;
    });
  }


  // ---- click any picture to see it larger
  function lightbox() {
    var root = document.querySelector('.md-content');
    if (!root || root._lb) return;
    root._lb = true;
    function ok(img) {
      return img.tagName === 'IMG' && !img.closest('.leaflet-container, .topic-card, .twemoji, .emojione, a[href]:not([href$=".png"]):not([href$=".jpg"]):not([href$=".gif"]):not([href$=".svg"])');
    }
    root.querySelectorAll('img').forEach(function (img) { if (ok(img)) img.classList.add('cp-zoomable'); });
    root.addEventListener('click', function (e) {
      var img = e.target;
      if (!img.classList || !img.classList.contains('cp-zoomable')) return;
      var card = img.closest('.tl-card');
      if (card && !card.classList.contains('is-current')) return;      // first click centres the postcard
      e.preventDefault();
      var fig = img.closest('figure, .pic-card');
      var cap = fig ? fig.querySelector('figcaption, strong') : null;
      var box = el('div', 'cp-lightbox');
      box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', img.alt || 'Picture');
      var inner = el('figure', 'cp-lightbox__inner');
      var big = el('img'); big.src = img.currentSrc || img.src; big.alt = img.alt || '';
      inner.appendChild(big);
      if (cap) { var c = el('figcaption'); c.innerHTML = cap.innerHTML; inner.appendChild(c); }
      var close = el('button', 'cp-lightbox__close', '×'); close.type = 'button'; close.setAttribute('aria-label', 'Close');
      box.appendChild(inner); box.appendChild(close);
      document.body.appendChild(box);
      document.documentElement.classList.add('cp-noscroll');
      close.focus();
      function shut() { box.remove(); document.documentElement.classList.remove('cp-noscroll'); document.removeEventListener('keydown', key); img.focus && img.focus(); }
      function key(ev) { if (ev.key === 'Escape') shut(); }
      box.addEventListener('click', function (ev) { if (ev.target === box || ev.target === close) shut(); });
      document.addEventListener('keydown', key);
    });
  }

  function init() {
    markTopics();
    lightbox();
    trackLab();
    document.querySelectorAll('.tl-scroll:not(.is-ready)').forEach(buildTimeline);
    document.querySelectorAll('.lesson:not(.is-ready)').forEach(buildLesson);
  }
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(init);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
