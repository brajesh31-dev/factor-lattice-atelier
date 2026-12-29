# Bounded prime-exponent rows

State a,b integers1..60 and op gcd/lcm/product. List primes2..59 complete under bound. Repeated divide each p while divisible, count exponent. Output exponent minimum, maximum or sum depending on operation. Product of powers exact integer, maximum result3600; omit rows with both input exponents0. Empty set yields result1.

Independent oracle enumerates prime candidates by trial divisibility; exponents count via successive p powers dividing input or output; computes gcd by enumerating divisors, lcm by first common positive multiple, product directly. Compare all3600 input pairs×3 operations, row arrays, exact reconstruction and geometry.

Svg x64+104col+8k and y25+29row, rectangle7×14. At most five active prime rows and ten exponent units. Draft separate from applied, valid distinct Apply, Undo, Reset, cap32.
